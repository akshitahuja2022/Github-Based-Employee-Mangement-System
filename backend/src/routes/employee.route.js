import express from "express";
import { createEmployee } from "../controllers/EmployeeController.js";
import { employeeListing } from "../controllers/employeeListing.controller.js";

const employeeRouter = express.Router();

employeeRouter.post("/create", createEmployee);
employeeRouter.get("/allEmployees", employeeListing);

export default employeeRouter;
