
import nodemailer from "nodemailer";

// Create transporter only once
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendOtpEmail = async (email, otp) => {
  try {
    const mailConfiguration = {
      from: `"Unlock Cinema" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "OTP Verification - Unlock Cinema",

      html: `
        <div>
          <h2>Unlock Cinema</h2>
          <p>Your verification OTP is:</p>
          <h1>${otp}</h1>
          <p>This OTP expires in 10 minutes.</p>
          <p>Do not share this OTP with anyone.</p>
        </div>
      `,
    };

    const info = await transporter.sendMail(
      mailConfiguration
    );

    console.log("OTP email sent:", info.messageId);

    return info;

  } catch (error) {
    console.error("OTP email failed:", {
      message: error.message,
      code: error.code,
      responseCode: error.responseCode,
      command: error.command,
    });

    throw error;
  }
};

export default sendOtpEmail;
