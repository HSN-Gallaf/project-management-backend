const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const statisticsController = require("../controllers/statistics.controller");

router.get("/", verifyToken, statisticsController.getStatistics);

module.exports = router;
