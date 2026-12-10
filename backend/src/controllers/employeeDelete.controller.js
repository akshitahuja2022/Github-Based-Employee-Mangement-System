import EmployeeModel from "../models/Employee.js";

const deleteEmployee = async (req, res) => {
  try {
    const employee = await EmployeeModel.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res
      .status(200)
      .json({ message: "Employee deleted successfully", id: employee._id });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid employee ID" });
    }
    res.status(500).json({ message: err.message });
  }
};

export { deleteEmployee };
