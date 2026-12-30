import { getDataFromToken } from "@/helpers/getDataFromToken";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import { connect } from "@/db/dbConfig";

export async function GET(req: NextRequest) {
    const userId = getDataFromToken(req);
    if (!userId) {
        const res = NextResponse.json({ error: "Unauthorized session, login again" }, { status: 401 });
        res.cookies.delete("token");
        return res;
    }

    try {
        await connect();
        
        const user = await User.findById(userId).select("-password -isAdmin");
        if (!user) {
          const res = NextResponse.json(
            { error: "Unauthorized session, login again" },
            { status: 401 },
          );
          res.cookies.delete("token");
          return res;
        }

        return NextResponse.json({
            message: "User fetched successfully",
            success: true,
            user,
        });
    } catch (error: any) {
        console.error(error);
        const res = NextResponse.json({ error: error.message }, { status: 500 });
        res.cookies.delete("token");
        return res;
    }
}