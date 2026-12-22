import path from "node:path";
const filePath = path.join("data", "employees.json");
console.log(filePath);

const filepath = path.resolve("data","employees.json");
console.log(filepath);

const Filepath = "./data/employees.json";
console.log(path.basename(Filepath));

const File_path = "./data/employees.json";
console.log(path.dirname(File_path));

const File_Path = "./data/employees.json";
console.log(path.extname(File_Path));


const _Path = "./data/employees.json";
console.log(path.parse(_Path));





