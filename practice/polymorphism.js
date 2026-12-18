class Employee {

    constructor(name, salary){
        this.name = name;
        this.salary = salary;
    }

    

    displayInfo() {
        // console.log("Employee Details .......");
        console.log(`Employee Name: ${this.name}`);
        console.log(`Employee Salary: ${this.salary}`);
    }
     
}


class Manager extends Employee {

    constructor(name, salary, department) {
        super(name, salary);
        this.department = department;
    }

    displayInfo() {
        console.log("Manager Details .......");
        super.displayInfo();
        console.log(`Manager Department: ${this.department}`);
    }

}

class Developer extends Employee {

    constructor(name, salary, programmingLanguage) {
        super(name, salary);
        this.programmingLanguage = programmingLanguage;
    }

    displayInfo() {
        console.log("Developer Details .......");
        super.displayInfo();
        console.log(`Developer Programming Language: ${this.programmingLanguage}`);
    }

}

const employees = [ new Employee("John Doe", 50000), 
           new Manager("Alice Smith", 80000, "IT"),
           new Developer("Bob Johnson", 60000, "JavaScript") 
    ];

employees.forEach(employee => { employee.displayInfo(); });