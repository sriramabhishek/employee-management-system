import os from "node:os";
console.log(os.platform());
 console.log(os.arch());

 const cpuInfo = os.cpus();

console.log(cpuInfo);
console.log("CPU cores:", cpuInfo.length);
console.log(os.totalmem());

const totalMemory = os.totalmem() / (1024 ** 3);

console.log(totalMemory.toFixed(2), "GB");

const freeMemory = os.freemem() / (1024 ** 3);

console.log(freeMemory.toFixed(2), "GB");

const uptime = os.uptime();

console.log(uptime, "seconds");

console.log(os.homedir());

console.log(os.hostname());