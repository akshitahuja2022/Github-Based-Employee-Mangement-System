import mongoose from "mongoose";
import { useDeferredValue } from "react";

const employeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String },
    department: { type: String, required: true },
    designation: { type: String, required: true },
  },
  { timestamps: true },
);

const EmployeeModel = mongoose.model("employeees", employeeSchema);

export default EmployeeModel;
