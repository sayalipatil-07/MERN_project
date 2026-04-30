const User = require("../models/User");
const bcrypt = require("bcryptjs");

// SIGN UP
exports.signup = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName || !lastName || !email || !password) {
    return res.json({ msg: "All fields required" });
  }

  const exist = await User.findOne({ email });
  if (exist) return res.json({ msg: "User already exists" });

  const hashed = await bcrypt.hash(password, 10);

  const user = new User({ firstName, lastName, email, password: hashed });
  await user.save();

  res.json({ msg: "Signup successful" });
};

// SIGN IN
exports.signin = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.json({ msg: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.json({ msg: "Invalid credentials" });

  res.json({ msg: "Login successful" });
};