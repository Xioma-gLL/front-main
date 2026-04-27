"use client";

import { ReactNode } from "react";
import { AuthProvider } from "../context/AuthContext";
import Navbar from "./Navbar";

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <Navbar />
      {children}
    </AuthProvider>
  );
}
