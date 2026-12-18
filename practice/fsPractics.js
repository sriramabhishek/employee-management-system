import { log } from "node:console";
import fs from "node:fs/promises";
const data = await fs.readFile("sample.txt", "utf-8");
console.log(data);

async function writeSampleFile() {
    try {
        await fs.writeFile("output.txt", "Hello, World!", "utf-8");
        console.log("File written successfully!");
    } catch (error) {
        console.error("Error writing file:", error);
    }
}
writeSampleFile();

async function appendToFile() {
    try {
        await fs.appendFile("output.txt", "\nWelcome to Node.js!");
        console.log("Text appended successfully!");
    } catch (error) {
        console.error("Error appending to file:", error);
    }   
}

appendToFile();

async function deleteFile() {
    try {
        await fs.unlink("input.txt");
        console.log("File deleted successfully!");
    } catch (error) {
        if (error.code === "ENOENT") {
            console.error("File not found:", error);
        } else {
            console.error("Error deleting file:", error);
        }
    }
}
deleteFile();

async function makeDirectory() {
    try {
        await fs.mkdir("practice/tempData", { recursive: true });
        console.log("Directory created sucessfully");
        
    }catch (error) {
        console.error("Error creating directory:", error);
    }
}
makeDirectory();

async function listDirectory() {
    try {
       const files = await fs.readdir("practice");
       console.log("Fetched files sucessfully .......");
       console.log(files);
    } catch (error) {
        console.log("Error fetching files from a directory :",error);
    }

}
listDirectory();