import mongoose from "mongoose";

// The schema defines the structure and validation rules for each task.
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required."],
      trim: true,
      maxlength: [100, "Task title cannot exceed 100 characters."]
    },
    description: {
      type: String,
      trim: true,
      default: ""
    },
    isCompleted: {
      type: Boolean,
      default: false
    },
    dueDate: {
      type: Date,
      default: null
    }
  },
  {
    // Mongoose automatically creates and updates createdAt and updatedAt.
    timestamps: true
  }
);

const Task = mongoose.model("Task", taskSchema);

export default Task;
