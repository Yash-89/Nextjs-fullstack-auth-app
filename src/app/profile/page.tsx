"use client"
import { useState } from "react";
import LogoutButton from "@/components/LogoutButton";
import axios from "axios";
import Link from "next/link";

export default function ProfilePage() {
  const [data, setData] = useState(null);

  const getUserDetails = async () => {
    const res = await axios.get("/api/users/user");
    console.log(res.data);
    setData(res.data.user._id);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p>Profile Page</p>
      <h2 className="p-2 rounded text-black bg-green-200">{!data ? "Nothing" : 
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
