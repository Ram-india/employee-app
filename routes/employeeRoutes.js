const express = require('express');
const{getEmployees, createEmployee, updateEmployee, deleteEmployee} = require('../controller/employeeController');
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();
// get all Employees

router.get("/", getEmployees);

// create a new Employee

router.post(
    "/",
authMiddleware,
roleMiddleware(["Admin", "Manager"]),
createEmployee);

// update employee

router.put('/:id', updateEmployee);

// Delete Employee
router.delete('/:id', deleteEmployee);

module.exports = router;