import EmployeeModel from "../models/Employee.js";

const createEmployee = async (req, res) => {
  try {
    const { name, email, phone, department, designation } = req.body;

    const existUser = await EmployeeModel.findOne({ email });

    if (!name || !email) {
      return res
        .status(400)
        .json({ message: "Name and email are required", success: false });
    }

    if (existUser) {
      return res
        .status(400)
        .json({ message: "Employee Already Exist", success: false });
    }

    const employee = await EmployeeModel.create({
      name,
      email,
      phone,
      department,
      designation,
    });

    res.status(201).json({
      success: true,
      message: "Employee Registration Succesfully",
      employee,
    });
  } catch (err) {
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

export { createEmployee };
