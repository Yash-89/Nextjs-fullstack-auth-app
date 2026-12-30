"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const AUTH_ROUTES = ["/login", "/signup", "/forgotPassword", "/resetPassword"];

export default function AuthSync() {
  const router = useRouter();

  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;

    const channel = new BroadcastChannel("auth");
    channel.onmessage = (event) => {
      const path = window.location.pathname;
      const isAuthRoute = AUTH_ROUTES.includes(path);
      if (path === "/verifyEmail") return;
      if (event.data === "login" && isAuthRoute) {
        router.replace("/profile");
      }
      else if (event.data === "logout" && !isAuthRoute) {
        router.replace("/login");
      }
    };

    return () => channel.close();
  }, [router]);

  return null;
}
