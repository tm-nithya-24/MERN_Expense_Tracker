const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please enter an expense title."],
      trim: true,
      maxlength: [80, "Title cannot exceed 80 characters."]
    },
    amount: {
      type: Number,
      required: [true, "Please enter an amount."],
      min: [0.01, "Amount must be greater than zero."]
    },
    category: {
      type: String,
      required: true,
      enum: ["Food", "Bills", "Entertainment", "Other"],
      default: "Other"
    },
    date: {
      type: Date,
      required: true,
      default: Date.now
    },
    note: {
      type: String,
      trim: true,
      maxlength: [240, "Note cannot exceed 240 characters."],
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Expense", expenseSchema);
