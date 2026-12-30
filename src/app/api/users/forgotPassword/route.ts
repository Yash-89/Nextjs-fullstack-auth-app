import User from "@/models/userModel";
import { connect } from "@/db/dbConfig";
import { sendEmail } from "@/helpers/mailer";
import { NextRequest, NextResponse } from "next/server";

connect();

export async function POST(req: NextRequest) {
    try {
        const reqBody = await req.json();
        const { email } = reqBody;

        // check if user exists
        const user = await User.findOne({ email }).lean();
        if (!user) {
            return NextResponse.json({ error: "That email is not registered" }, { status: 404 });
        }

        // send reset password email
        await sendEmail({ email, emailType: "RESET", userId: user._id });
        return NextResponse.json({ message: "Password reset email sent successfully" }, { status: 200 });
    } catch (error: any) {
        console.error(error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}