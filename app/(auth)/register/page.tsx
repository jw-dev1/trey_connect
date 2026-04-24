import { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a new Trey Connect account",
};

export default function RegisterPage() {
  return <RegisterForm />;
}