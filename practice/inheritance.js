class Employee {

    constructor(name, role, salary) {
        this.name = name;
        this.role = role;
        this.salary = salary;
    }

    displayInfo() {
        console.log(`Employee Name: ${this.name}`);
        console.log(`Employee Role: ${this.role}`);
        console.log(`Employee Salary: ${this.salary}`);
    }
}
class Manager extends Employee {
    constructor(name, role, salary, department) {
        super(name, role, salary);
        this.department = department;
    }

    displayInfo() {
        console.log("Manager Details");
        super.displayInfo();
        console.log(`Department: ${this.department}`);
    }

    
}
const manager1 = new Manager("Alice Smith", "Project Manager", 80000, "IT");
manager1.displayInfo();
//super.displayInfo();
console.log(`Manager Department: ${manager1.department}`);