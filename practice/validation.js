let salary = "25000";
let numericSalary = Number(salary);

if(salary.trim() === "" ){
    console.log("Salary cannot be empty.");
}else if(isNaN(numericSalary)){
    console.log("Salary must be a number.");
}else if(numericSalary <= 0){
    console.log("Salary cannot be negative.");
}else{
    console.log(`Valid salary entered.${numericSalary}`);
}