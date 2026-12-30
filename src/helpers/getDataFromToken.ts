import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export const getDataFromToken = (req: NextRequest) => {
  const token = req.cookies.get("token")?.value || "";
  if (!token) return "";

  const secret = process.env.TOKEN_SECRET;
  if (!secret) throw new Error("TOKEN_SECRET is not configured");

  try {
    const decodedToken: any = jwt.verify(token, secret);
    return decodedToken.id;
  } catch (error: any) {
    if (error instanceof jwt.JsonWebTokenError) return "";
    throw new Error(error.message || "Failed to get data from token");
  }
};
