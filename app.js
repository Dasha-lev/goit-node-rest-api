import express from "express";
import authRouter from "./routes/auth.js";
import contactsRouter from "./routes/contactsRouter.js";

const app = express();

app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/contacts", contactsRouter);

export default app;
