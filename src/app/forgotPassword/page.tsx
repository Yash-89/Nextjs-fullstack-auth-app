"use client";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import errorToastHandler from "@/helpers/errorToastHandler";

export default function forgotPasswordPage() {
    const [email, setEmail] = useState("");

    const handleSubmit = async () => {
        try {
            const res = await axios.post("/api/users/forgotPassword", { email });
            toast.success(res.data.message || "Password reset email sent successfully");
            setEmail("");
        } catch (error: any) {
            errorToastHandler(error);
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-2xl">Forgot Password</h1>
            <br />
            <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-gray-300 rounded-md py-2 px-4 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
                onClick={handleSubmit}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
                Send Reset Link
            </button>
        </div>
    );
}