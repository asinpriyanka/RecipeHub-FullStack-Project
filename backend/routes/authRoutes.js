import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
const router = express.Router();
const token = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

router.post("/signup", async (req,res) => {
  try {
    const { name,email,password } = req.body;
    if (await User.findOne({email})) return res.status(400).json({message:"Email already exists"});
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({name,email,password:hashed});
    res.status(201).json({token:token(user._id), user:{id:user._id,name:user.name,email:user.email}});
  } catch(e) { res.status(500).json({message:e.message}); }
});

router.post("/login", async (req,res) => {
  try {
    const { email,password } = req.body;
    const user = await User.findOne({email});
    if (!user || !(await bcrypt.compare(password,user.password)))
      return res.status(401).json({message:"Invalid email or password"});
    res.json({token:token(user._id), user:{id:user._id,name:user.name,email:user.email}});
  } catch(e) { res.status(500).json({message:e.message}); }
});
export default router;