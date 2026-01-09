import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import { registerSchema, loginSchema } from "../validation/authSchemas.js";


export const register = async (req, res) => {
  const { error, value } = registerSchema.validate(req.body);

  if (error) return res.status(400).json({ message: error.message });

  const { email, password } = value;

  const existingUser = await User.findOne({ where: { email } });

  if (existingUser)
    return res.status(409).json({ message: "Email in use" });

  const hashPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    email,
    password: hashPassword,
  });

  return res.status(201).json({
    user: {
      email: newUser.email,
      subscription: newUser.subscription,
    },
  });
};


export const login = async (req, res) => {
  const { error, value } = loginSchema.validate(req.body);

  if (error) return res.status(400).json({ message: error.message });

  const { email, password } = value;

  const user = await User.findOne({ where: { email } });

  if (!user) return res.status(401).json({ message: "Email or password is wrong" });

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch)
    return res.status(401).json({ message: "Email or password is wrong" });

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: "23h",
  });

  await User.update({ token }, { where: { id: user.id } });

  return res.json({
    token,
    user: {
      email: user.email,
      subscription: user.subscription,
    },
  });
};


export const logout = async (req, res) => {
  await User.update({ token: null }, { where: { id: req.user.id } });
  return res.status(204).send();
};


export const current = async (req, res) => {
  const user = req.user;

  return res.json({
    email: user.email,
    subscription: user.subscription,
  });
};
