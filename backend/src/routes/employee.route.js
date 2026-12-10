import express from "express";
import { createEmployee } from "../controllers/EmployeeController";

const employeeRouter = express.Router();

employeeRouter.post("/create", createEmployee);

export default employeeRouter;
