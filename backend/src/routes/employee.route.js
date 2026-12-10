import express from "express";
import { createEmployee } from "../controllers/EmployeeController.js";

const employeeRouter = express.Router();

employeeRouter.post("/create", createEmployee);

export default employeeRouter;
