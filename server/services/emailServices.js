import transporter from "../config/mail.js";

export const sendDeadlineReminder = async (
  email,
  name,
  scholarship
) => {

  const mailOptions = {

    from: process.env.EMAIL_USER,

    to: email,

    subject: `Reminder: ${scholarship.title} deadline is approaching`,

    html: `
      <h2>Hello ${name},</h2>

      <p>This is a reminder that the scholarship below is nearing its deadline.</p>

      <h3>${scholarship.title}</h3>

      <p><strong>Provider:</strong> ${scholarship.provider}</p>

      <p><strong>Deadline:</strong>
      ${new Date(
        scholarship.deadline
      ).toDateString()}</p>

      <a href="${scholarship.applicationLink}">
      Apply Now
      </a>

      <br><br>

      <p>Best of luck!</p>

      <p>Scholarship Portal Team</p>
    `,
  };

  await transporter.sendMail(mailOptions);

};