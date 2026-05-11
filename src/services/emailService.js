import nodemailer from "nodemailer";

export async function sendRegistrationEmail(email, password) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: email,
    subject: "Akun Monitoring Kualitas Udara",
    html: `
      <h2>Registrasi Berhasil</h2>
      <p>Email: ${email}</p>
      <p>Password: ${password}</p>
      <p>Silakan login ke website monitoring kualitas udara.</p>
    `,
  });
}
