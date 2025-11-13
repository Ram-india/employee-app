const Employee = require("../model/employee");


// get all employee

const getEmployees = async (req,res) => {
    try{
        const employees = await Employee.find();
        res.json(employees)
    }catch(error){
        res.json(500).json({error: "Internal server Error"})
    }
};

// CREATE EMPLOYEE

const createEmployee = async (req, res)=>{
    try{
        const employee= await Employee.create (req.body);
        res.status(201).json(employee);
    }catch(error){
        res.status(500).json({error:"Internal server error"});
    }
};

// UPDATE Employee by ID
const updateEmployee = async (req, res) => {
    try {
      // Step 1: Get the employee ID from the URL
      const employeeId = req.params.id;
  
      // Step 2: Get the updated data from the request body
      const updatedData = req.body;
  
      // Step 3: Find the employee by ID and update the data
      const employee = await Employee.findByIdAndUpdate(employeeId, updatedData, {
        new: true,          // return the updated employee document
        runValidators: true // apply schema validation rules
      });
  
      // Step 4: Check if employee exists
      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }
  
      // Step 5: Send success response
      res.status(200).json({
        message: "Employee updated successfully!",
        employee
      });
  
    } catch (error) {
      // Step 6: Handle any errors
      res.status(500).json({
        error: "Internal Server Error",
        details: error.message
      });
    }
  };

  // Delete Employee by ID
const deleteEmployee = async (req, res) => {
    try {
      // Step 1: Get the employee ID from the URL
      const employeeId = req.params.id;
  
      const employee = await Employee.findByIdAndDelete(employeeId);
 
      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }
      res.status(200).json({
        message: "Employee Deleted successfully!",
        deleteEmployee: employee
      });
  
    } catch (error) {
      // Step 6: Handle any errors
      res.status(500).json({
        error: "Internal Server Error",
        details: error.message
      });
    }
  };

module.exports = {
    getEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee,
};

