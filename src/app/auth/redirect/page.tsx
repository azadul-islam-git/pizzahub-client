import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const AuthRedirectPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  switch (session.user.role) {
    case "vendor":
      redirect("/vendor/dashboard");

    case "admin":
      redirect("/admin/dashboard");

    case "customer":
    default:
      redirect("/customer/dashboard");
  }
};

export default AuthRedirectPage;
