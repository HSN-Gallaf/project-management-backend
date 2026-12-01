// imports
const express = require("express"); //importing express package
const app = express(); // creates a express application
const dotenv = require("dotenv").config(); //this allows me to use my .env values in this file
const morgan = require("morgan");
const cors = require("cors");
const connectToDB = require("./config/db.js");
const emailController = require("./controllers/email.controller.js");
// Routes Import
const authRoutes = require("./routes/auth.routes");
const projectRoutes = require("./routes/project.routes.js");
const taskRoutes = require("./routes/task.routes.js");
const noteRoutes = require("./routes/note.routes.js");
const statisticsRoutes = require("./routes/statistics.routes.js");
const emailRoutes = require("./routes/email.routes.js");

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/auth", authRoutes);
app.use("/projects", projectRoutes);
app.use("/tasks", taskRoutes);
app.use("/notes", noteRoutes);
app.use("/statistics", statisticsRoutes);
app.use("/email", emailRoutes);

// const CHECK_INTERVAL = 10 * 1000;
const CHECK_INTERVAL = 60 * 60 * 1000;

// connect to database and listen on Port 3000
async function startServer() {
  const PORT = process.env.PORT || 3000;
  await connectToDB();

  app.listen(PORT, () => {
    console.log(`App is running on port ${PORT}`);
    setInterval(emailController.sendDueTaskEmail, CHECK_INTERVAL);
  });
}

startServer();
