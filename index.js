import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "./models/User.js";
import dbConnection from "./dbConnection.js";
const app = express();
app.use(express.json());
dbConnection();
app.post("/register", async (req, res) => {
  const { name, password, email, confirm_password } = req.body;
  if (password !== confirm_password) {
    return res.status(400).send("Passwords do not match");
  }
  const existingUser = await User.find({ email });
  if (existingUser.length > 0) {
    return res.status(400).send("User already exists");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({ name, password: hashedPassword, email });
  await newUser.save();
  res.status(201).send("User registered successfully");
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).send("Invalid credentials");
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).send("Invalid credentials");
  }
  const token = jwt.sign(
    { userId: user._id, username: user.name, email: user.email },
    "your_jwt_secret",
    {
      expiresIn: "1h",
    }
  );
  res.status(200).json({ token });
});
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
