import express from "express";
import { createEmployee } from "../controllers/EmployeeController.js";

const employeeRouter = express.Router();

employeeRouter.post("/employees", createEmployee);

export default employeeRouter;
