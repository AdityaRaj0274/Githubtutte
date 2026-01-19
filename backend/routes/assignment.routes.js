const express = require("express");
const Assignment = require("../models/Assignment");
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
  "/create",
  auth,
  role(["teacher"]),
  upload.single("file"),
  async (req, res) => {
    const assignment = new Assignment({
      title: req.body.title,
      description: req.body.description,
      deadline: req.body.deadline,
      teacherId: req.user.id,
      fileUrl: req.file?.path
    });
    await assignment.save();
    res.json({ message: "Assignment created" });
  }
);

router.get("/", auth, async (req, res) => {
  const assignments = await Assignment.find();
  res.json(assignments);
});

module.exports = router;
