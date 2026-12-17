import Employee from "../models/employee.js"

// Add new Employee
export const createEmployee = async (req, res) => {
    try {
        const employee = await Employee.create(req.body)
        res.status(201).json(employee);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Get all Employees
// GET /api/v1/employee
export const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find()
        res.status(200).json({
            data: {
                employees: employees,
                message: "All employees data fetched",
            },
        })
    } catch (error) {
        res.status(404).json({
            message: error.message,
        });
    }
};

export const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id)
        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            })
        }
        res.status(200).json(employee);
    } catch (error) {
        res.status(404).json({
            message: error.message
        });
    }
};


// Update an Employee 
export const updateEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        })
        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }
        res.status(200).json(employee);
    } catch (error) {
        res.status(404).json({
            message: error.message
        });
    }
};


// Delete an Employee
const deleteEmployee=async(req,res)=>{
    try {
        const employee=await Employee.findByIdAndDelete(req.params.id);
        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }
        res.status(200).json({
            message: "Employee deleted successfully"
        });
    }catch(error){
        res.status(404).json({
            message: error.message
        });
    }
}