const employees =[{
    name: "John Doe",
    salary: 50000
}, {
    name: "Jane Smith",
    salary: 60000
}, {
    name: "Bob Johnson",
    salary: 70000
}];

// .................foreach............

// const employeename_salary = employees.forEach(employee => {
//     console.log(`Employee Name: ${employee.name}, Salary: ${employee.salary}`);
// });

// .................map............

// const employeeName = employees.map(employee => {
//     return employee.name});
// console.log(employeeName);

// .................filter............

// const employeeSalary = employees.filter(employee => {
//     return employee.salary > 55000;
//     // console.log(employeeSalary);
// });
// console.log(employeeSalary);


//..........find............

//...........task1.......


// const employee =  employees.find(employee => {
//     return employee.salary > 55000;
// });
// console.log(employee);

//...........task2.......

// const employeeName =  employees.find(employee => {
//     return employee.name === "John Doe";
// });
// console.log(employeeName);

//...........task3.......

// const employee =  employees.find(employee => {
//     return employee.salary > 100000;
// });
// console.log(employee);


//..........some............

// const hasHighSalary = employees.some(employee => {
//     return employee.salary > 100000;
// });
// console.log(hasHighSalary);      

//..........every............

// const allHaveHighSalary = employees.every(employee => {
//     return employee.salary > 55000;
// });
// console.log(allHaveHighSalary);