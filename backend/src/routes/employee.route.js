import express from "express";
import { createEmployee } from "../controllers/EmployeeController.js";
import { employeeListing } from "../controllers/employeeListing.controller.js";
import updateEmployee from "../controllers/employeeUpdate.controller.js";
import { deleteEmployee } from "../controllers/employeeDelete.controller.js";

const employeeRouter = express.Router();

employeeRouter.post("/create", createEmployee);
employeeRouter.get("/allEmployees", employeeListing);
employeeRouter.put("/employees/:id", updateEmployee);
employeeRouter.delete("/employees/:id", deleteEmployee);

export default employeeRouter;
