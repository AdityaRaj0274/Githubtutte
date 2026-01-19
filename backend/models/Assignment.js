const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema({
  title: String,
  description: String,
  deadline: Date,
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  fileUrl: String
});

module.exports = mongoose.model("Assignment", assignmentSchema);
