const Employee = 
    {
       id: 1,
       name: 'Sriram Abhishek',
       email: 'abhishek@example.com',
       phoneNumber: '9784566789',
       role: 'Developer',
    }

const jsonString = JSON.stringify(Employee);
// console.log(jsonString);

const jsonParser = JSON.parse(jsonString);
console.log(jsonParser);
console.log( typeof jsonParser);