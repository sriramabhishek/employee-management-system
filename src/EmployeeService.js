import fs from "node:fs/promises";


const FILE_PATH = "./data/employees.json";

async function loadEmployee() {

     try {
        const data = await fs.readFile(FILE_PATH, "utf-8");
        return JSON.parse(data)
    } catch (error) {
       if (error.code === "ENOENT") {
            return [];
        }

        throw error;

     }
     
}

//loadEmployee();

   async function saveEmployees(employees) {

    try {
     
      
        const data = JSON.stringify(employees,null,2);
        await fs.writeFile(FILE_PATH, data, "utf8");
        
    } catch (error) {
        console.error("Error saving employees:", error.message);
        throw error;
    }
   

    
   }




 async function addEmployee(employee) {

    //console.log("DEBUG: addEmployee function called");

    const employees = await loadEmployee();

    //console.log("Existing IDs:", employees.map(emp => emp.id));
   // console.log("Incoming ID:", employee.id);
    const existingEmployee = employees.find(emp => emp.id === employee.id);

    if(existingEmployee){
        throw new Error("User ID already exists");
        
    }

    const existingEmail = employees.find(
            emp => emp.email.toLowerCase() === employee.email.toLowerCase()
        );

        if (existingEmail) {
            throw new Error("Email address already registered");
        }
    
        // Check duplicate phone number
    const existingPhone = employees.find(
        emp => emp.phoneNumber.trim() === employee.phoneNumber.trim()
    );

    if (existingPhone) {
        throw new Error("Phone number already registered");
    }

    employees.push(employee);
   
    await saveEmployees(employees);

    console.log("Employee added successfully!");
}


 async function getAllEmployees() {

    const employees = await loadEmployee();
    return employees;
}

 async function getEmployeeById(id) {

    const employees = await loadEmployee();

    const employee = employees.find(employee => employee.id === id);
    
    return employee;
}

async function updateEmployee(id, updatedEmployee) {

    const employees = await loadEmployee();

    const index = employees.findIndex(
        employee => employee.id === id
    );

    if (index === -1) {
        throw new Error("Employee not found");
    }

    // Check duplicate email only when a new email is provided
    if (updatedEmployee.email) {

        const existingEmail = employees.find(
            emp =>
                emp.email.toLowerCase() === updatedEmployee.email.trim().toLowerCase()
                && emp.id !== id
        );

        if (existingEmail) {
            throw new Error("Email address already registered");
        }
    }

    if (updatedEmployee.phoneNumber) {
    const existingPhone = employees.find(
        emp =>
            emp.phoneNumber === updatedEmployee.phoneNumber.trim()
            && emp.id !== id
    );

    if (existingPhone) {
        throw new Error("Phone number already registered");
    }
}

    employees[index] = {
        ...employees[index],
        ...updatedEmployee
    };

    await saveEmployees(employees);

    console.log("Employee updated successfully!");

    return employees[index];
}

 async function deleteEmployee(id) {
    const employees = await loadEmployee();
    const index = employees.findIndex(employee => employee.id === id);
    if (index !== -1) {
        const deletedEmployee = employees.splice(index, 1)[0];
        await saveEmployees(employees);
        console.log("Employee deleted successfully!");
        return deletedEmployee;
    } else {
        throw new Error("Employee not found");
        return null;
    }
}

export { addEmployee , getAllEmployees, getEmployeeById, updateEmployee, deleteEmployee };
