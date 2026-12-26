import cron from "node-cron";

const startDeadlineReminder = () => {

  cron.schedule("0 9 * * *", async () => {

    console.log("Running scholarship reminder job...");

    // We'll call reminderService here later
    await checkScholarshipDeadlines();
  });

};

export default startDeadlineReminder;