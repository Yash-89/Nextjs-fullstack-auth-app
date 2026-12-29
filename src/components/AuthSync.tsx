"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const AUTH_ROUTES = ["/login", "/signup", "/verifyEmail", "/forgotPassword", "/resetPassword"];

export default function AuthSync() {
  const router = useRouter();

  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;

    const channel = new BroadcastChannel("auth");
    channel.onmessage = (event) => {
      const isAuthRoute = AUTH_ROUTES.includes(window.location.pathname);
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
