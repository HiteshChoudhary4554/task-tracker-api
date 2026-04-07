import express from "express";

const app = express();

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));

// import all routes
import userRouter from "./modules/auth/auth.routes.js";
import taskRouter from "./modules/task/task.routes.js";

app.use("/api/user", userRouter);
app.use("/api/task", taskRouter);

export default app;
