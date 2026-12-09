import mongoose from "mongoose";
import Task from "../models/Task.js";
import asyncHandler from "../utils/asyncHandler.js";

// POST /api/tasks - validate and save a new task.
export const createTask = asyncHandler(async (req, res) => {
  const { title, description, isCompleted, dueDate } = req.body;

  // Return a clear 400 response when the required title is missing.
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ message: "Title is required." });
  }

  const task = await Task.create({
    title,
    description,
    isCompleted,
    dueDate
  });

  return res.status(201).json(task);
});

// GET /api/tasks - return all tasks, with optional completion filtering.
export const getTasks = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.query.completed !== undefined) {
    if (!["true", "false"].includes(req.query.completed)) {
      return res.status(400).json({
        message: "The completed query parameter must be true or false."
      });
    }

    filter.isCompleted = req.query.completed === "true";
  }

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  return res.status(200).json(tasks);
});

// GET /api/tasks/:id - find one task by its MongoDB ObjectId.
export const getTaskById = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: "Task not found." });
  }

  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  return res.status(200).json(task);
});

// PUT/PATCH /api/tasks/:id - update only the supported task properties.
export const updateTask = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: "Task not found." });
  }

  const allowedFields = ["title", "description", "isCompleted", "dueDate"];
  const updates = {};

  // Ignore fields that are not part of the Task data model.
  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(req.body, field)) {
      updates[field] = req.body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      message: "Provide at least one valid task field to update."
    });
  }

  if (Object.prototype.hasOwnProperty.call(updates, "title") &&
      (typeof updates.title !== "string" || !updates.title.trim())) {
    return res.status(400).json({ message: "Title cannot be empty." });
  }

  const task = await Task.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  return res.status(200).json(task);
});

// DELETE /api/tasks/:id - remove the selected task permanently.
export const deleteTask = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: "Task not found." });
  }

  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  return res.status(200).json({
    message: "Task deleted successfully.",
    deletedTask: task
  });
});
