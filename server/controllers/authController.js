import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";

export async function registerUser(req, res, next) {
  try {
    const { name, email, password, interests = [], skills = [], targetRole } = req.body;
    if (!name || !email || !password) {
      res.status(400);
      throw new Error("Name, email, and password are required");
    }

    const existing = await User.findOne({ email });
    if (existing) {
      res.status(409);
      throw new Error("User already exists");
    }

    const user = await User.create({ name, email, password, interests, skills, targetRole });
    res.status(201).json({
      token: generateToken(user._id),
      user: publicUser(user)
    });
  } catch (error) {
    next(error);
  }
}

export async function loginUser(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error("Invalid email or password");
    }

    res.json({ token: generateToken(user._id), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function getProfile(req, res) {
  res.json({ user: publicUser(req.user) });
}

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    interests: user.interests,
    skills: user.skills,
    targetRole: user.targetRole
  };
}

