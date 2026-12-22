
import http from "node:http";

const server = http.createServer((req, res) => {

    if (req.method === "GET" && req.url === "/") {
        res.end("Welcome to EMS");
    }

    else if (req.method === "GET" && req.url === "/employees") {
        res.end("Employee list endpoint");
    }

    else if (req.method === "GET" && req.url === "/about") {
        res.end("Employee Management System API");
    }

    else {
        res.writeHead(404, {
            "Content-Type": "text/plain"
        });

        res.end("Route not found");
    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
}); 
