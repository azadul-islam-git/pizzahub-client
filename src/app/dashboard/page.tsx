import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { getSession } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await getSession(await headers());

  if (!session) {
    redirect("/sign-in");
  }

  const role = session.user.role;

  switch (role) {
    case "vendor":
      redirect("/dashboard/vendor");

    case "customer":
      redirect("/dashboard/customer");

    case "admin":
      redirect("/dashboard/admin");

    default:
      redirect("/");
  }
}
