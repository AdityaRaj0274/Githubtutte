const express = require("express");
const Submission = require("../models/Submission");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const multer = require("multer");

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

router.post(
  "/submit",
  auth,
  role(["student"]),
  upload.single("file"),
  async (req, res) => {
    const submission = new Submission({
      assignmentId: req.body.assignmentId,
      studentId: req.user.id,
      fileUrl: req.file.path,
      submittedAt: new Date()
    });
    await submission.save();
    res.json({ message: "Assignment submitted" });
  }
);

router.post(
  "/evaluate/:id",
  auth,
  role(["teacher"]),
  async (req, res) => {
    await Submission.findByIdAndUpdate(req.params.id, {
      marks: req.body.marks,
      feedback: req.body.feedback,
      status: "evaluated"
    });
    res.json({ message: "Assignment evaluated" });
  }
);

module.exports = router;
