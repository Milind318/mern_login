const express = require("express");
const router = express.Router();
const Student = require("../models/studentModel");
const authMiddleware = require("../middlewares/authMiddleware");

// get all students (admin only)
router.get("/", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ msg: "Forbidden" });
  const students = await Student.getAll();
  res.json(students);
});

// add student
router.post("/", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ msg: "Forbidden" });
  const { user_id, course } = req.body;
  const result = await Student.create({ user_id, course });
  res.json(result);
});

// update student
router.put("/:id", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ msg: "Forbidden" });
  const { course } = req.body;
  const result = await Student.update(req.params.id, course);
  res.json(result);
});

// delete student
router.delete("/:id", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ msg: "Forbidden" });
  const result = await Student.delete(req.params.id);
  res.json(result);
});

module.exports = router;
