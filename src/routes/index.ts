import studentRouter from "./studentRoutes";
import attendanceRouter from "./attendanceRoutes";
import userRouter from "./userRoutes";

import { Router } from "express";

const mainRouter: Router  = Router();

mainRouter.use("/students", studentRouter);
mainRouter.use("/attendances", attendanceRouter);
mainRouter.use("/users",  userRouter);

export {mainRouter};
