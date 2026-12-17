import { getSession } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const AuthRedirectPage = async () => {
  const session = await getSession(await headers());

  if (!session) {
    redirect("/sign-in");
  }

  switch (session.user.role) {
    case "vendor":
      redirect("/dashboard/vendor");

    case "admin":
      redirect("/dashboard/admin");

    case "customer":
    default:
      redirect("/dashboard/customer");
  }
};

export default AuthRedirectPage;
