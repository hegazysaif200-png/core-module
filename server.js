const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

    function send(status, data) {
        res.writeHead(status, { "Content-Type": "application/json" });
        res.end(JSON.stringify(data));
    }

    
    function readData() {
        return JSON.parse(fs.readFileSync("./users.json", "utf8"));
    }


    function saveData(data) {
        fs.writeFileSync("./users.json", JSON.stringify(data, null, 2));
    }

    // 1 POST  Add User
    if (req.method === "POST" && req.url === "/user") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            const newUser = JSON.parse(body);
            const data = readData();

            for (const id in data.users) {
                if (data.users[id].email === newUser.email) {
                    send(400, { message: "Email already exists" });
                    return;
                }
            }

            newUser.id = data.nextId;
            data.users[data.nextId] = newUser;
            data.nextId++;

            saveData(data);

            send(201, newUser);
        });
    }

    // 2 PATCH  Update User
    else if (req.method === "PATCH" && req.url.startsWith("/user/")) {

        const id = req.url.split("/")[2];
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            const updates = JSON.parse(body);
            const data = readData();

            if (!data.users[id]) {
                send(404, { message: "User not found" });
                return;
            }

            if (updates.name !== undefined) {
                data.users[id].name = updates.name;
            }

            if (updates.age !== undefined) {
                data.users[id].age = updates.age;
            }

            if (updates.email !== undefined) {
                data.users[id].email = updates.email;
            }

            saveData(data);

            send(200, data.users[id]);
        });
    }

    // 3  Delete User
    else if (req.method === "DELETE" && req.url.startsWith("/user/")) {

        const id = req.url.split("/")[2];
        const data = readData();

        if (!data.users[id]) {
            send(404, { message: "User not found" });
            return;
        }

        delete data.users[id];

        saveData(data);

        send(200, { message: "User deleted successfully" });
    }

    // 4  Get All Users
    else if (req.method === "GET" && req.url === "/user") {

        const data = readData();

        send(200, data.users);
    }

    // 5  Get User By ID
    else if (req.method === "GET" && req.url.startsWith("/user/")) {

        const id = req.url.split("/")[7];
        const data = readData();

        if (!data.users[id]) {
            send(404, { message: "User not found" });
            return;
        }

        send(200, data.users[id]);
    }

    
    else {
        send(404, { message: "Route not found" });
    }

});


server.listen(3000, () => {
    console.log("Server running on port 3000");
});