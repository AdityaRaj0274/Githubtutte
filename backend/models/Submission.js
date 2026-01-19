const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
  assignmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Assignment"
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  fileUrl: String,
  submittedAt: Date,
  marks: Number,
  feedback: String,
  status: {
    type: String,
    enum: ["submitted", "evaluated"],
    default: "submitted"
  }
});

module.exports = mongoose.model("Submission", submissionSchema);
