import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const DB_NAME = "pizzahub";

type AuthInstance = ReturnType<typeof createAuth>;

type AuthCache = {
  client: MongoClient;
  auth: AuthInstance;
};

/**
 * Serverless instances (Vercel) reuse this module across requests, but a `MongoClient`
 * whose topology has been closed never recovers on its own — every later operation fails
 * with `MongoTopologyClosedError` until the instance is recycled. A failed first connect
 * closes the topology too, which is why one transient connection error used to break the
 * whole dashboard for the lifetime of the instance.
 *
 * So the client + auth instance live on `globalThis` (reused while the instance is warm)
 * and are rebuilt whenever the client is no longer usable.
 */
const globalCache = globalThis as unknown as {
  pizzahubAuthCache?: AuthCache;
};

function createAuth(client: MongoClient) {
  return betterAuth({
    emailAndPassword: {
      enabled: true,
    },
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID as string,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      },
    },

    user: {
      additionalFields: {
        role: {
          type: "string",
          required: false,
          defaultValue: "customer",
          input: true,
        },
        businessName: {
          type: "string",
          required: false,
        },
        subscriptionPlan: {
          type: "string",
          required: false,
          defaultValue: "free",
          input: false,
        },
        isBlocked: {
          type: "boolean",
          required: false,
          defaultValue: false,
          input: false,
        },
      },
    },

    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            // Public registration can create only customer or vendor accounts.
            const role = user.role === "vendor" ? "vendor" : "customer";

            return {
              data: {
                ...user,
                role,
              },
            };
          },
        },

        update: {
          before: async (data) => {
            if (
              Object.prototype.hasOwnProperty.call(data, "role") ||
              Object.prototype.hasOwnProperty.call(data, "isBlocked")
            ) {
              return false;
            }

            return { data };
          },
        },
      },
    },

    plugins: [
      jwt({
        jwt: {
          issuer: process.env.BETTER_AUTH_URL!,
          audience: process.env.BETTER_AUTH_URL!,
          definePayload: ({ user }) => ({
            id: user.id,
            email: user.email,
            role: user.role,
          }),
        },
      }),
    ],

    database: mongodbAdapter(client.db(DB_NAME), {
      client,
    }),
  });
}

function isClientUsable(client: MongoClient): boolean {
  try {
    const internals = client as unknown as {
      s?: { hasBeenClosed?: boolean };
      topology?: { isDestroyed?: () => boolean } | undefined;
    };

    if (internals.s?.hasBeenClosed) {
      return false;
    }

    const topology = internals.topology;

    // No topology yet means the driver has not connected; it connects lazily on the first
    // operation, so the client is still perfectly usable.
    if (!topology) {
      return true;
    }

    return !(typeof topology.isDestroyed === "function" && topology.isDestroyed());
  } catch {
    // Driver internals changed shape — let the operation itself decide instead of guessing.
    return true;
  }
}

function createCache(): AuthCache {
  const client = new MongoClient(process.env.BETTER_AUTH_DB_URI as string, {
    maxPoolSize: 5,
    connectTimeoutMS: 8_000,
    serverSelectionTimeoutMS: 8_000,
  });

  return { client, auth: createAuth(client) };
}

function invalidateCache(): void {
  const cache = globalCache.pizzahubAuthCache;
  globalCache.pizzahubAuthCache = undefined;

  if (cache) {
    void cache.client.close().catch(() => undefined);
  }
}

function getAuthInstance(): AuthInstance {
  const cache = globalCache.pizzahubAuthCache;

  if (cache && isClientUsable(cache.client)) {
    return cache.auth;
  }

  invalidateCache();

  const fresh = createCache();
  globalCache.pizzahubAuthCache = fresh;

  return fresh.auth;
}

const CONNECTION_ERROR_NAMES = new Set([
  "MongoTopologyClosedError",
  "MongoClientClosedError",
  "MongoNotConnectedError",
  "MongoServerSelectionError",
  "MongoNetworkError",
]);

const CONNECTION_ERROR_PATTERN =
  /Topology is closed|already been closed|must be connected before running operations|server selection timed out|ECONNREFUSED|ENOTFOUND|ETIMEDOUT|getaddrinfo/i;

/** Errors that mean "this client instance is dead" and a brand-new client can recover from. */
const DEAD_CLIENT_ERROR_NAMES = new Set([
  "MongoTopologyClosedError",
  "MongoClientClosedError",
  "MongoNotConnectedError",
]);

const DEAD_CLIENT_ERROR_PATTERN =
  /Topology is closed|already been closed|must be connected before running operations/i;

function causes(error: unknown, depth = 0): Error[] {
  if (!(error instanceof Error) || depth > 5) {
    return [];
  }

  return [error, ...causes((error as { cause?: unknown }).cause, depth + 1)];
}

function matchesConnectionError(error: unknown, names: Set<string>, pattern: RegExp): boolean {
  return causes(error).some((cause) => names.has(cause.name) || pattern.test(cause.message));
}

/**
 * Runs `run` against a healthy Better Auth instance, replacing the underlying Mongo client
 * if it turned out to be closed. Dead clients are retried once with a fresh one; other
 * connection problems (e.g. the database being unreachable) are surfaced as-is so the next
 * request starts from a clean client instead of a poisoned one.
 */
async function withRecovery<T>(run: (auth: AuthInstance) => Promise<T>): Promise<T> {
  try {
    return await run(getAuthInstance());
  } catch (error) {
    if (!matchesConnectionError(error, CONNECTION_ERROR_NAMES, CONNECTION_ERROR_PATTERN)) {
      throw error;
    }

    invalidateCache();

    if (!matchesConnectionError(error, DEAD_CLIENT_ERROR_NAMES, DEAD_CLIENT_ERROR_PATTERN)) {
      throw error;
    }

    return await run(getAuthInstance());
  }
}

/** `auth.api.getSession` that survives a closed/stale Mongo connection. */
export async function getSession(headers: Headers) {
  return withRecovery((authInstance) => authInstance.api.getSession({ headers }));
}

export const auth = new Proxy({} as AuthInstance, {
  get(_target, property) {
    const instance = getAuthInstance();
    const value = Reflect.get(instance as object, property, instance);

    if (typeof value === "function") {
      return value.bind(instance);
    }

    // `auth.api.getSession` and friends are methods of the api object, so keep `this` bound.
    if (property === "api" && value && typeof value === "object") {
      return new Proxy(value as object, {
        get(target, key) {
          const member = Reflect.get(target, key, target);
          return typeof member === "function" ? member.bind(target) : member;
        },
      });
    }

    return value;
  },
  has(_target, property) {
    return property in (getAuthInstance() as object);
  },
});
