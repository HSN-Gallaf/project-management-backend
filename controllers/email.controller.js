const nodemailer = require("nodemailer");
const Task = require("../models/Task");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const checkEmail = async () => {
  try {
    await transporter.verify();
    console.log("Server is ready to take our messages");
  } catch (err) {
    console.error("Verification failed:", err);
  }
};

const getDueTaskDates = async () => {
  try {
    const now = new Date();
    const threeDaysFromNow = new Date();
    threeDaysFromNow.setDate(now.getDate() + 3);

    return await Task.find({
      dueDate: { $gte: now, $lte: threeDaysFromNow },
      sentEmail: false,
    }).populate("assignedTo");

    // res.status(200).json(dueTasks);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const sendDueTaskEmail = async () => {
  try {
    const dueTasks = await getDueTaskDates();

    if (!dueTasks || dueTasks.length === 0) return;

    for (let i = 0; i < dueTasks.length; i++) {
      const task = dueTasks[i];

      const info = await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: task.assignedTo.username,
        subject: `Reminder: ${task.name} is due in 3 days`,
        text: `Your task "${task.name}" is due in 3 days.`,
        html: `<p>Your task <strong>${task.name}</strong> is due in 3 days.</p>`,
      });

      await Task.findByIdAndUpdate(task._id, {
        sentEmail: true,
      });
      console.log("Message sent: %s", info.messageId);
    }
  } catch (err) {
    console.error("Error while sending mail:", err);
  }
};
module.exports = { checkEmail, getDueTaskDates, sendDueTaskEmail };
