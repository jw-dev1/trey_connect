import { Metadata } from "next";
import { LoginForm } from "@/components/auth/login";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Trey Connect account",
};

export default function LoginPage() {
  return <LoginForm />;
}