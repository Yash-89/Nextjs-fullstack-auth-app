import { BrevoClient, Brevo, BrevoError } from "@getbrevo/brevo";
import nodemailer from "nodemailer";
import User from "@/models/userModel";
import bcryptjs from "bcryptjs";

export const sendEmail = async ({ email, emailType, userId }: any) => {
  try {
    const hashedToken = await bcryptjs.hash(userId.toString(), 10);
    const updateFields =
      emailType === "VERIFY"
        ? { verifyToken: hashedToken, verifyTokenExpiry: Date.now() + 3600000 }
        : {
            forgotPasswordToken: hashedToken,
            forgotPasswordTokenExpiry: Date.now() + 3600000,
          };

    const user = await User.findByIdAndUpdate(userId, updateFields);

    /**
     * Send email using mailtrap smtp server
     */
    // var transport = nodemailer.createTransport({
    //   host: "sandbox.smtp.mailtrap.io",
    //   port: 2525,
    //   auth: {
    //     user: process.env.MAIL_USER,
    //     pass: process.env.MAIL_PASS,
    //   },
    // });

    /**
     * Send email using brevo smtp server
     */
    // var transport = nodemailer.createTransport({
    //   host: "smtp-relay.brevo.com",
    //   port: 587,
    //   auth: {
    //     user: process.env.MAIL_USER,
    //     pass: process.env.MAIL_PASS,
    //   },
    // });

    /**
     * Common body for smtp method
     */
    // const mailResponse = transport.sendMail(
    //   {
    //     from: "yashproraj@gmail.com",
    //     to: email,
    //     subject:
    //       emailType === "VERIFY" ? "Verify your email" : "Reset your password",
    //     html: `<p>
    //         Click <a href="${process.env.DOMAIN}/${emailType === "VERIFY" ? "verifyEmail" : "resetPassword"}?token=${hashedToken}">
    //             here
    //         </a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
    //         or copy and paste the link below in your browser:
    //         <br />
    //         ${process.env.DOMAIN}/${emailType === "VERIFY" ? "verifyEmail" : "resetPassword"}?token=${hashedToken}
    //     </p>`,
    //   },
    //   (error, info) => {
    //     if (error) {
    //       return console.log(error);
    //     }
    //     console.log("Message sent: %s", info.messageId);
    //   },
    // );

    /**
     * Send email using brevo api key
     */
    const brevoClient = new BrevoClient({
      apiKey: process.env.MAIL_API_TOKEN!,
    });

    const mailResponse = await brevoClient.transactionalEmails.sendTransacEmail(
      {
        sender: {
          email: "yashproraj@gmail.com",
          name: "Yash Sharma",
        },
        subject:
          emailType === "VERIFY" ? "Verify your email" : "Reset your password",
        to: [
          {
            email,
            name: user.username,
          },
        ],
        htmlContent: `<p>
          Click <a href="{{params.domain}}/${emailType === "VERIFY" ? "verifyEmail" : "resetPassword"}?token={{params.token}}">
              here
          </a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
          or copy and paste the link below in your browser:
          <br />
          {{params.domain}}/${emailType === "VERIFY" ? "verifyEmail" : "resetPassword"}?token={{params.token}}
        </p>`,
        params: {
          domain: process.env.DOMAIN,
          token: hashedToken,
        },
      },
    );

    return mailResponse;
  } catch (error: any) {
    if (error instanceof Brevo.UnauthorizedError) {
      throw new Error("Invalid API key");
    } else if (error instanceof Brevo.TooManyRequestsError) {
      const retryAfter = error.rawResponse?.headers.get("retry-after");
      throw new Error(
        retryAfter
          ? `Rate limited. Retry after ${retryAfter}s`
          : "Rate limited",
      );
    } else if (error instanceof BrevoError) {
      throw new Error(`API error\n${error.message}`);
    } else {
      throw new Error(error.message);
    }
  }
};
