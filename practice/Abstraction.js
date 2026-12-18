class Employee {


    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    calculateSalary() {
    throw new Error("calculateSalary() must be implemented by child classes");
}
}

class PermanentEmployee extends Employee {

    calculateSalary() {
        return this.salary;
    }
}

class ContractEmployee extends Employee {

    calculateSalary() {
        return this.salary * 0.8; // Assuming contract employees get 80% of their salary
    }
}

const permanentEmployee = new PermanentEmployee("John Doe", 50000);
const contractEmployee = new ContractEmployee("Jane Smith", 50000);

console.log(`Permanent Employee Salary: ${permanentEmployee.calculateSalary()}`);
console.log(`Contract Employee Salary: ${contractEmployee.calculateSalary()}`);