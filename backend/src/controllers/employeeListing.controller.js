import EmployeeModel from "../models/Employee.js";

const employeeListing = async (req, res) => {
  try {
    const employees = await EmployeeModel.find();
    res.status(200).json({
      message: "Employee Fetched Successfully",
      success: true,
      employees,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

export { employeeListing };
