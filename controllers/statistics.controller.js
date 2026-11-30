const Project = require("../models/Project");
const Task = require("../models/Task");

const getStatistics = async (req, res) => {
  try {
    const projectCount = await Project.countDocuments({
      members: req.user._id,
    });

    const finishedTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "finished",
    });

    const unCompletedTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: { $in: ["pending", "started"] },
    });

    const highPriorityTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      priority: "high",
    });

    const overdueTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      dueDate: { $lt: new Date() },
      status: { $nin: ["finished", "cancelled"] },
    });

    res.status(200).json({
      projectCount: projectCount,
      finishedTasks: finishedTasks,
      unCompletedTasks: unCompletedTasks,
      highPriorityTasks: highPriorityTasks,
      overdueTasks: overdueTasks,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getTasksStatus = async (req, res) => {
  try {
    const pendingTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "pending",
    });

    const startedTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "started",
    });

    const finishedTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "finished",
    });

    const cancelledTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "cancelled",
    });

    res.status(200).json({
      pendingTasks: pendingTasks,
      startedTasks: startedTasks,
      finishedTasks: finishedTasks,
      cancelledTasks: cancelledTasks,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
module.exports = {
  getStatistics,
  getTasksStatus,
};
