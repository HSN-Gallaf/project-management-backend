const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const statisticsController = require("../controllers/statistics.controller");

router.get("/", verifyToken, statisticsController.getStatistics);

router.get("/task-status", verifyToken, statisticsController.getTasksStatus);

module.exports = router;
