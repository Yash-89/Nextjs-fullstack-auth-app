"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function LogoutButton() {
  const router = useRouter();

  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      toast.success("Logout successful");
      router.push("/login");
    } catch (error: any) {
      console.log(
        "Logout failed\n" +
          (error.response?.data.error ? error.response?.data.error : error),
      );
      toast.error(error.message || "Logout failed, please try again...");
    }
  };

  return (
    <button
      onClick={logout}
      className="px-4 py-2 mt-4 text-white bg-red-500 rounded hover:bg-red-600"
    >
      Logout
    </button>
  );
}
