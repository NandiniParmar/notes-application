import type { Metadata } from "next";
import { RegisterForm } from "@/components/forms/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account — NoteSpace",
  description: "Create a new NoteSpace account",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
