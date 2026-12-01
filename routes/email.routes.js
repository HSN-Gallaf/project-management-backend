const router = require("express").Router();
const emailController = require("../controllers/email.controller");

router.get("/check-email", emailController.checkEmail);

router.get("/due-tasks", emailController.getDueTaskDates);

module.exports = router;
