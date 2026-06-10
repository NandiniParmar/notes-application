import type { Metadata } from "next";
import { LoginForm } from "@/components/forms/LoginForm";

export const metadata: Metadata = {
  title: "Sign In — NoteSpace",
  description: "Sign in to your NoteSpace account",
};

export default function LoginPage() {
  return <LoginForm />;
}
