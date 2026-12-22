import Employee from './Employee.js';
import { addEmployee, getAllEmployees, getEmployeeById, updateEmployee, deleteEmployee } from './EmployeeService.js';
import readline from "node:readline/promises";
import {
    validateName,
    validateSalary,
    validateEmail,
    validatePhone,
    validateId,
    validateDate,
    validateEmployeeDates
} from "./EmployeeValidation.js";

import { stdin as input, stdout as output } from "node:process";
//employee management system - version 1//
// Version 2 - Git diff practice

const rl = readline.createInterface({
   input : process.stdin,
   output : process.stdout
});

async function startApp(){

    let running = true;

    while(running){

        console.log("\n===============================");
        console.log("  EMPLOYEE MANAGEMENT SYSTEM ");
        console.log("===============================");
        console.log("1. Add Employee");
        console.log("2. View All Employees");
        console.log("3. Search Employee By ID");
        console.log("4. Update Employee");
        console.log("5. Delete Employee");
        console.log("6. Exit");
    

    const choice = await rl.question("\n Enter your choice ........");
    try {
        switch (choice) {
        case "1":{
                console.log("\n--- Add New Employee ---");

        const id = Number(await rl.question("Enter Employee ID: "));
        const name = await rl.question("Enter Employee Name: ");
        const email = await rl.question("Enter Email: ");
        const phoneNumber = await rl.question("Enter Phone Number: ");
        const role = await rl.question("Enter Role: ");
        const salary = Number(await rl.question("Enter Salary: "));
        const department = await rl.question("Enter Department: ");
        const address = await rl.question("Enter Address: ");
        const dateOfJoining = await rl.question("Enter Date of Joining (YYYY-MM-DD): ");
        const dateOfBirth = await rl.question("Enter Date of Birth (YYYY-MM-DD): ");

        validateId(id);
        validateName(name);
        validateEmail(email);
        validatePhone(phoneNumber);
        validateSalary(salary);
        validateName(role);
        validateName(department);
        validateName(address);
        validateDate(dateOfJoining);
        validateDate(dateOfBirth);
         // Validate DOB and joining date together
        validateEmployeeDates(dateOfBirth, dateOfJoining);

            const employee = new Employee(
                id,
                name,
                email,
                phoneNumber,
                role,
                salary,
                department,
                address,
                dateOfJoining,
                dateOfBirth
            );

            try {
                    await addEmployee(employee);
            } catch (error) {
                    console.log("Error:", error.message);
}
         } break;

        case "2": {

            console.log("\n--- All Employee Records ---");

                    const employees = await getAllEmployees();

                    if (employees.length === 0) {
                        console.log("No employees found.");
                    } else {
                        employees.forEach(employee => {
                            console.log("\n----------------------------");
                            console.log(`ID: ${employee.id}`);
                            console.log(`Name: ${employee.name}`);
                            console.log(`Email: ${employee.email}`);
                            console.log(`Phone: ${employee.phoneNumber}`);
                            console.log(`Role: ${employee.role}`);
                            console.log(`Salary: ${employee.salary}`);
                            console.log(`Department: ${employee.department}`);
                            console.log(`Address: ${employee.address}`);
                            console.log(`Joining Date: ${employee.dateOfJoining}`);
                            console.log(`Date of Birth: ${employee.dateOfBirth}`);
                        });
                    }
                    
                }break;

        case "3": {
                    
                console.log("\n--- Search Employee By ID ---");

                    const id = Number(await rl.question("Enter Employee ID: "));
                    validateId(id);

                    const employee = await getEmployeeById(id);

                    if (employee) {
                        console.log("\nEmployee Found!");
                        console.log("----------------------------");
                        console.log(`ID: ${employee.id}`);
                        console.log(`Name: ${employee.name}`);
                        console.log(`Email: ${employee.email}`);
                        console.log(`Phone: ${employee.phoneNumber}`);
                        console.log(`Role: ${employee.role}`);
                        console.log(`Salary: ${employee.salary}`);
                        console.log(`Department: ${employee.department}`);
                        console.log(`Address: ${employee.address}`);
                        console.log(`Joining Date: ${employee.dateOfJoining}`);
                        console.log(`Date of Birth: ${employee.dateOfBirth}`);
                    } else {
                        console.log("Employee not found.");
                    }

                    break;
                }

        case "4": {
                    console.log("\n--- Update Employee ---");

                    const id = Number(await rl.question("Enter Employee ID: "));
                    validateId(id);
                    const employee = await getEmployeeById(id);

                    if (!employee) {
                        console.log("Employee not found.");
                        break;
                    }

                    console.log("\nCurrent Employee Details:");
                    console.log(`Name: ${employee.name}`);
                    console.log(`Role: ${employee.role}`);
                    console.log(`Salary: ${employee.salary}`);
                    console.log(`Department: ${employee.department}`);
                    console.log(`email: ${employee.email}`);
                    console.log(`phoneNumber: ${employee.phoneNumber}`)

                    console.log("\nEnter new details (press Enter to keep existing value)");

                    const role = await rl.question("Enter New Role: ");
                    const salaryInput = await rl.question("Enter New Salary: ");
                    const department = await rl.question("Enter New Department: ");
                    const email = await rl.question("Enter New email: ")
                    const phone = await rl.question("Enter New phone number: ")
                    if (email.trim() !== "") {
                   validateEmail(email);
                    }

                    if(phone.trim() !==""){
                        validatePhone(phone);
                    }

                    if (salaryInput.trim() !== "") {
                    validateSalary(Number(salaryInput));
                    }

                    const updatedDetails = {
                        role: role.trim() || employee.role,
                        salary: salaryInput.trim()
                            ? Number(salaryInput)
                            : employee.salary,
                        department: department.trim() || employee.department,
                        email: email.trim() || employee.email,
                        phone: phone.trim() || employee.phoneNumber
                    };

                    const updatedEmployee = await updateEmployee(id, updatedDetails);

                    console.log("\nUpdated Employee Details:");
                    console.log(updatedEmployee);

                    break;
                }

        case "5": {
                        console.log("\n--- Delete Employee ---");

                        const id = Number(await rl.question("Enter Employee ID: "));
                        validateId(id);
                        const employee = await getEmployeeById(id);

                        if (!employee) {
                            console.log("Employee not found.");
                            break;
                        }

                        console.log("\nEmployee Details:");
                        console.log(`ID: ${employee.id}`);
                        console.log(`Name: ${employee.name}`);
                        console.log(`Role: ${employee.role}`);
                        console.log(`Department: ${employee.department}`);

                        const confirmation = await rl.question(
                            "\nAre you sure you want to delete this employee? (yes/no): "
                        );

                        if (confirmation.trim().toLowerCase() === "yes") {
                            const deletedEmployee = await deleteEmployee(id);

                            if (deletedEmployee) {
                                console.log(`Employee ${deletedEmployee.name} deleted successfully.`);
                            }
                        } else {
                            console.log("Deletion cancelled.");
                        }

                        break;
                    }

            case "6":
                running = false;
                console.log("Thank you for using Employee Management System!");
                break;

            default:
                console.log("Invalid choice. Please select 1-6.");
        }
    } catch (error) {
        console.log("Error:", error.message);
    }
    }

    rl.close();
} 

startApp();



















