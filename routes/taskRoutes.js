import express from "express";
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} from "../controllers/taskController.js";

const router = express.Router();

// Collection routes create tasks and retrieve the task list.
router.route("/")
  .post(createTask)
  .get(getTasks);

// Resource routes retrieve, update, or delete one task by its ID.
router.route("/:id")
  .get(getTaskById)
  .put(updateTask)
  .patch(updateTask)
  .delete(deleteTask);

export default router;
