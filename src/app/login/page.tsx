"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import notifyAuthChange from "@/helpers/notifyAuthChange";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });
  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const onLogin = async () => {
    try {
      setLoading(true);
      const res = await axios.post("/api/users/login", user);
      console.log("Login successful:", res.data);
      toast.success("Login successful");
      notifyAuthChange("login");
      router.replace(`/profile`);
    } catch (error: any) {
      console.log(
        "Login failed\n" +
          (error.response?.data.error ? error.response?.data.error : error),
      );
      toast.error(error.response?.data?.error || error.message || "Login failed, please try again...");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setUser({
      email: "",
      password: "",
    });
  }, []);

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>{loading ? "Logging in..." : "Login"}</h1>
      <hr />
      <label htmlFor="email">email</label>
      <input
        className="p-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:border-gray-600"
        id="email"
        type="email"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        placeholder="email"
      />
      <label htmlFor="password">password</label>
      <input
        className="p-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:border-gray-600"
        id="password"
        type="password"
        value={user.password}
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        placeholder="password"
      />
      <button
        className={`p-2 border border-gray-300 rounded-md mb-4 ${buttonDisabled ? "" : "focus:outline-none focus:border-gray-600"}`}
        onClick={buttonDisabled ? undefined : onLogin}
      >
        {buttonDisabled ? "No Login" : "Login"}
      </button>
      <Link href="/forgotPassword">Forgot Password?</Link>
      <Link href="/signup">Don't have an account? Signup</Link>
    </div>
  );
}
