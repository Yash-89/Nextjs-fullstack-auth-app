import { NextResponse } from "next/server";

export async function POST() {
    try {
        const res = NextResponse.json({ message: "Logout successful", success: true });
        res.cookies.set("token", "", {
            httpOnly: true,
            expires: new Date(0),
        });

        return res;
    } catch (error: any) {
        console.error(error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}