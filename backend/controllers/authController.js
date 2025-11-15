import User from "../models/User.js";
import bcrypt from "bcryptjs";

// Register a new user
export const register = async (req, res) => {
  try {
    const { username, password } = req.body;
    if(!username || !password) return res.status(400).json({ message: "All fields required" });

    const existingUser = await User.findOne({ username });
    if(existingUser) return res.status(400).json({ message: "Username already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword });
    await user.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if(!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // ⚡ Make sure session exists
    if (!req.session) return res.status(500).json({ message: "Session not initialized" });

    req.session.userId = user._id; // ✅ Save userId in session
    res.json({ message: "Login successful" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Logout
export const logout = (req, res) => {
  if (req.session) {
    req.session.destroy(err => {
      if(err) return res.status(500).json({ message: err.message });
      res.clearCookie("connect.sid");
      res.json({ message: "Logged out" });
    });
  } else {
    res.status(400).json({ message: "No session found" });
  }
};
