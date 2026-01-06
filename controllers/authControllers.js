import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import gravatar from "gravatar";
import { User } from "../db/models/user.js";

export const register = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(409).json({ message: "Email in use" });

    const hashPassword = await bcrypt.hash(password, 10);

    const avatarURL = gravatar.url(email, { s: "250", d: "identicon" }, true);

    const user = await User.create({ email, password: hashPassword, avatarURL });

    res.status(201).json({
      user: { email: user.email, avatarURL: user.avatarURL },
    });
  } catch (e) {
    next(e);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: "Email or password is wrong" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: "Email or password is wrong" });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "23h" });
    await user.update({ token });

    res.json({
      token,
      user: { email: user.email, avatarURL: user.avatarURL },
    });
  } catch (e) {
    next(e);
  }
};
