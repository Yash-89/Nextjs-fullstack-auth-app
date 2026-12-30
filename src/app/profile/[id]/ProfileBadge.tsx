import { io } from "next/cache";
import mongoose from "mongoose";
import User from "@/models/userModel";
import { connect } from "@/db/dbConfig";
import { notFound } from "next/navigation";

export default async function ProfileBadge({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await io();

  if (!mongoose.Types.ObjectId.isValid(id)) notFound();

  await connect();
  const user = await User.findById(id).select("username").lean();

  if (!user) notFound();

  return (
    <span className="p-2 ml-2 rounded bg-orange-500 text-black">{user.username || id}</span>
  );
}