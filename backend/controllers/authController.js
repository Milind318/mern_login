const User = require("../models/userModel");
const Student = require("../models/studentModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "supersecretjwt"; // your secret

exports.signup = async (req, res) => {
  try {
    const { name, email, password, course } = req.body;
    if (!name || !email || !password || !course)
      return res.status(400).json({ msg: "All fields are required" });

    const existingUser = await User.findByEmail(email);
    if (existingUser) return res.status(400).json({ msg: "User already exists" });

    // Create user
    const userResult = await User.create({ name, email, password, role: "student" });
    const user_id = userResult.insertId;

    // Create student profile
    await Student.create({ user_id, course });

    const token = jwt.sign({ id: user_id, role: "student" }, JWT_SECRET, { expiresIn: "1d" });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ msg: "All fields are required" });

    const user = await User.findByEmail(email);
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};
