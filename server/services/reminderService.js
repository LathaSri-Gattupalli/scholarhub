import Progress from "../models/Progress.js";
import { sendDeadlineReminder } from "./emailService.js";

export const checkScholarshipDeadlines = async () => {
  try {
    // Get all progress records with student and scholarship details
    const progressRecords = await Progress.find()
      .populate("student")
      .populate("scholarship");

    const today = new Date();

    for (const progress of progressRecords) {
      const scholarship = progress.scholarship;
      const student = progress.student;

      // Skip if scholarship or student doesn't exist
      if (!scholarship || !student) continue;

      const deadline = new Date(scholarship.deadline);

      // Calculate remaining days
      const timeDifference = deadline.getTime() - today.getTime();

      const daysRemaining = Math.ceil(
        timeDifference / (1000 * 60 * 60 * 24)
      );

      // ===============================
      // 7-Day Reminder
      // ===============================

      if (
        daysRemaining === 7 &&
        !progress.sevenDayReminderSent
      ) {
        await sendDeadlineReminder(
          student.email,
          student.name,
          scholarship
        );

        progress.sevenDayReminderSent = true;

        await progress.save();

        console.log(
          `7-day reminder sent to ${student.email}`
        );
      }

      // ===============================
      // 1-Day Reminder
      // ===============================

      if (
        daysRemaining === 1 &&
        !progress.oneDayReminderSent
      ) {
        await sendDeadlineReminder(
          student.email,
          student.name,
          scholarship
        );

        progress.oneDayReminderSent = true;

        await progress.save();

        console.log(
          `1-day reminder sent to ${student.email}`
        );
      }
    }
  } catch (error) {
    console.error("Reminder Service Error:", error);
  }
};