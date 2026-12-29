import nodemailer from "nodemailer";
import User from "@/models/userModel";
import bcryptjs from "bcryptjs";

export const sendEmail = async ({ email, emailType, userId }: any) => {
  try {
    const hashedToken = await bcryptjs.hash(userId.toString(), 10);

    if (emailType === "VERIFY") {
      await User.findByIdAndUpdate(userId, {
        verifyToken: hashedToken,
        verifyTokenExpiry: Date.now() + 3600000,
      });
    } else if (emailType === "RESET") {
      await User.findByIdAndUpdate(userId, {
        forgotPasswordToken: hashedToken,
        forgotPasswordTokenExpiry: Date.now() + 3600000,
      });
    }

    var transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: process.env.MAILTRAP_USER,
        pass: process.env.MAILTRAP_PASS,
      },
    });

    /*
      For live email sending, you can use the following configuration:
    */
    // var transport = nodemailer.createTransport({
    //   host: "live.smtp.mailtrap.io",
    //   port: 587,
    //   auth: {
    //     user: "api",
    //     pass: process.env.MAILTRAP_API_TOKEN,
    //   },
    // });

    const mailResponse = transport.sendMail(
      {
        from: "yashproraj@gmail.com",
        to: email,
        subject:
          emailType === "VERIFY" ? "Verify your email" : "Reset your password",
        html: `<p>
            Click <a href="${process.env.DOMAIN}/${emailType === "VERIFY" ? "verifyEmail" : "resetPassword"}?token=${hashedToken}">
                here
            </a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
            or copy and paste the link below in your browser:
            <br />
            ${process.env.DOMAIN}/${emailType === "VERIFY" ? "verifyEmail" : "resetPassword"}?token=${hashedToken}
        </p>`,
      },
      (error, info) => {
        if (error) {
          return console.log(error);
        }
        console.log("Message sent: %s", info.messageId);
      },
    );

    return mailResponse;
  } catch (error: any) {
    throw new Error(error.message);
  }
};
