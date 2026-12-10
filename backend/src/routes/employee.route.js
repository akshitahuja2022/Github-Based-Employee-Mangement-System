import express from "express";
import { createEmployee } from "../controllers/EmployeeController.js";
import { employeeListing } from "../controllers/employeeListing.controller.js";
import updateEmployee from "../controllers/employeeUpdate.controller.js";

const employeeRouter = express.Router();

employeeRouter.post("/create", createEmployee);
employeeRouter.get("/allEmployees", employeeListing);
employeeRouter.put("/employees/:id", updateEmployee);

export default employeeRouter;
