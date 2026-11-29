const Note = require("../models/Note");
const Task = require("../models/Task");

const createOneNote = async (req, res) => {
  try {
    const foundTask = await Task.findById(req.params.taskId);

    if (!foundTask) return res.status(404).json({ message: "Task not found" });

    const { title, content } = req.body;

    if (!title || !content)
      return res
        .status(400)
        .json({ message: "title and content are required" });

    const createdNote = await Note.create({
      title: title,
      content: content,
      user: req.user._id,
      task: req.params.taskId,
    });

    res.status(201).json(createdNote);
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }

    if (err.code === 11000) {
      return res.status(409).json({
        message: "Username already exists",
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getAllTaskNotes = async (req, res) => {
  try {
    const foundTask = await Task.findById(req.params.taskId);

    if (!foundTask) return res.status(404).json({ message: "Task not found" });

    const allTaskNotes = await Note.find({ task: foundTask._id }).sort({
      updatedAt: -1,
    });

    res.status(200).json(allTaskNotes);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getAllMyNotes = async (req, res) => {
  try {
    const foundNotes = await Note.find({ user: req.user._id }).sort({
      updatedAt: -1,
    });

    res.status(200).json(foundNotes);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateOneNote = async (req, res) => {
  try {
    const foundNote = await Note.findById(req.params.noteId);

    if (!foundNote) return res.status(404).json({ message: "Note not found" });

    if (!foundNote.user.equals(req.user._id))
      return res
        .status(403)
        .json({ message: "You are not authorized to update this note" });

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.noteId,
      {
        title: req.body.title,
        content: req.body.content,
      },
      { returnDocument: "after", runValidators: true },
    );

    res.status(200).json(updatedNote);
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }

    if (err.code === 11000) {
      return res.status(409).json({
        message: "Username already exists",
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const deleteOneNote = async (req, res) => {
  try {
    const foundNote = await Note.findById(req.params.noteId);

    if (!foundNote) return res.status(404).json({ message: "Note not found" });

    if (!foundNote.user.equals(req.user._id))
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this note" });

    await Note.findByIdAndDelete(req.params.noteId);

    res.sendStatus(204);
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createOneNote,
  getAllTaskNotes,
  getAllMyNotes,
  updateOneNote,
  deleteOneNote,
};
