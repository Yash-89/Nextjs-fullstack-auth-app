"use client"
import { useState } from "react";
import LogoutButton from "@/components/LogoutButton";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import errorToastHandler from "@/helpers/errorToastHandler";

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState(null);

  const getUserDetails = async () => {
    try {
      const res = await axios.get("/api/users/user");
      setData(res.data.user._id); 
    } catch (error: any) {
      setData(null);
      errorToastHandler(error);
      router.replace("/login");
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p>Profile Page</p>
      <h2 className="p-2 rounded text-black bg-green-200">{!data ? "No user data" : 
        <Link href={`/profile/${data}`}>
          View Profile
        </Link>}
      </h2>
      <hr />
      <LogoutButton />

      <button
        onClick={getUserDetails}
        className="px-4 py-2 mt-4 text-white bg-blue-500 rounded hover:bg-blue-600"
      >
        Get User Details
      </button>
    </div>
  );
}
