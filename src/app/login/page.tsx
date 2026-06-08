import { LoginForm } from "@/components/forms/login-form";
import { isAuthenticated } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Login() {
  const user = await isAuthenticated();
  if (user) {
    if (user.role === "STAFF") {
      redirect("/staff");
    } else {
      redirect("/dashboard");
    }
  }
  return (
    <div className="bg-app-background min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full">
        <LoginForm />
      </div>
    </div>
  );
}
