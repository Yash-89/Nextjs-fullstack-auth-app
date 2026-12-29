"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function resetPasswordPage() {
    const router = useRouter();
    const [pass, setPass] = useState("");
    const [confirmPass, setConfirmPass] = useState("");
    const [token, setToken] = useState("");
    const [error, setError] = useState("");
    const [buttonDisabled, setButtonDisabled] = useState(true);

    const resetPassword = async () => {
        try {
            const res = await axios.post("/api/users/resetPassword", { token, password: pass });
            if (res.status == 200) {
                toast.success(res.data.message || "Password reset successful");
                router.replace("/login");
            } else
                toast.error(res.data.message || "Password reset failed");
        } catch (error: any) {
            toast.error(error.message || "Something went wrong...");
        }
    }

    useEffect(() => {
        const urlToken = window.location.search.split("=")[1];
        setToken(urlToken || "");
    }, []);

    useEffect(() => {
        if (confirmPass.length > 0 && pass !== confirmPass) {
            setError("Passwords do not match");
            setButtonDisabled(true);
        } else {
            setError("");
            setButtonDisabled(false);
        }
    }, [pass, confirmPass]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-2xl">Reset Password</h1>
            <br />
            <input
                type="password"
                placeholder="New Password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                className="border border-gray-300 rounded-md py-2 px-4 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                className="border border-gray-300 rounded-md py-2 px-4 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
                onClick={resetPassword}
                disabled={buttonDisabled}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 mb-2 rounded-md disabled:opacity-50"
                >
                Reset
            </button>
            {error && <p className="text-red-500">{error}</p>}
        </div>
    )
}