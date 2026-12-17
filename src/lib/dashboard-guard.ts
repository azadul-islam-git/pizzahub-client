import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { getSession } from "@/lib/auth";

const DASHBOARD_ROLES = ["vendor", "customer", "admin"] as const;

export type DashboardRole = (typeof DASHBOARD_ROLES)[number];

const DASHBOARD_HOME: Record<DashboardRole, string> = {
  vendor: "/dashboard/vendor",
  customer: "/dashboard/customer",
  admin: "/dashboard/admin",
};

/**
 * Server-side guard for a role-specific dashboard subtree.
 *
 * `dashboard/layout.tsx` only knows that the visitor has *a* valid session — it cannot
 * tell which subtree was requested. Each nested layout (`admin/`, `vendor/`,
 * `customer/`) calls this so a customer landing on `/dashboard/admin` is sent back to
 * their own dashboard instead of rendering the admin UI with 403 API errors.
 */
export async function requireDashboardRole(role: DashboardRole): Promise<void> {
  const session = await getSession(await headers());

  if (!session) {
    redirect("/sign-in");
  }

  const userRole = session.user.role;

  if (!DASHBOARD_ROLES.includes(userRole as DashboardRole)) {
    redirect("/");
  }

  if (session.user.isBlocked === true) {
    redirect("/");
  }

  if (userRole !== role) {
    redirect(DASHBOARD_HOME[userRole as DashboardRole]);
  }
}
