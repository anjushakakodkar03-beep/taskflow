const Task = require("../models/Task");

const getTasks = async (req, res) => {
  try {
    const query = { createdBy: req.user._id };

    if (req.query.status) {
      query.status = req.query.status;
    }

    const tasks = await Task.find(query).sort({ dueDate: 1, createdAt: -1 });
    return res.json({ tasks });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch tasks." });
  }
};

const createTask = async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      createdBy: req.user._id
    });

    return res.status(201).json({ task });
  } catch (error) {
    return res.status(400).json({ message: "Failed to create task." });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    return res.json({ task });
  } catch (error) {
    return res.status(400).json({ message: "Failed to update task." });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    return res.json({ message: "Task deleted successfully." });
  } catch (error) {
    return res.status(400).json({ message: "Failed to delete task." });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};
