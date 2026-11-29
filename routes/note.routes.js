const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const noteController = require("../controllers/note.controller");

router.post("/:taskId", verifyToken, noteController.createOneNote);

router.get("/:taskId", verifyToken, noteController.getAllTaskNotes);

router.get("/", verifyToken, noteController.getAllMyNotes);

router.put("/:noteId", verifyToken, noteController.updateOneNote);

router.delete("/:noteId", verifyToken, noteController.deleteOneNote);

module.exports = router;
