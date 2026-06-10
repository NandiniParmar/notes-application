"use client";

import { useState } from "react";
import { User } from "@/types/user";
import { MOCK_USER } from "@/constants";

export function useAuth() {
  // TODO: Replace with real auth state — read from session/token/cookie
  const [user] = useState<User>(MOCK_USER);

  const logout = () => {
    // TODO: Call logout API — POST /api/auth/logout — then clear session/token
    window.location.href = "/login";
  };

  return { user, logout };
}
