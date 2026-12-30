import { getDataFromToken } from "@/helpers/getDataFromToken";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import { connect } from "@/db/dbConfig";

connect();

export async function GET(req: NextRequest) {
    try {
        const userId = await getDataFromToken(req);
        if (!userId)
            return NextResponse.json({ error: "Unauthorized session, login again" }, { status: 401 });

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