// server.js
// Express.js + Node.js Modules Project with CSS Frontend

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// File path
const filePath = path.join(__dirname, "students.json");

// Create students.json if not exists
if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]");
}

// HOME PAGE
app.get("/", (req, res) => {
    res.send(`
    <html>
    <head>
        <title>Student Management</title>
        <style>
            body{
                font-family: Arial, sans-serif;
                background:#f4f6f8;
                text-align:center;
                margin-top:50px;
            }
            .container{
                width:400px;
                margin:auto;
                background:white;
                padding:25px;
                border-radius:10px;
                box-shadow:0 0 10px rgba(0,0,0,0.1);
            }
            input{
                width:80%;
                padding:10px;
                margin:10px;
            }
            button,a{
                padding:10px 15px;
                background:#007bff;
                color:white;
                border:none;
                border-radius:5px;
                text-decoration:none;
                cursor:pointer;
            }
            a{
                display:inline-block;
                margin-top:10px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Student Management</h1>

            <form action="/students" method="POST">
                <input type="text" name="name" placeholder="Enter student name" required>
                <br>
                <button type="submit">Add Student</button>
            </form>

            <br>
            <a href="/students">View Students</a>
        </div>
    </body>
    </html>
    `);
});

// VIEW STUDENTS
app.get("/students", (req, res) => {
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

    let rows = data.map(student => `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
        </tr>
    `).join("");

    res.send(`
    <html>
    <head>
        <title>Students List</title>
        <style>
            body{
                font-family: Arial, sans-serif;
                background:#f4f6f8;
                text-align:center;
                margin-top:40px;
            }
            table{
                margin:auto;
                border-collapse:collapse;
                background:white;
                box-shadow:0 0 10px rgba(0,0,0,0.1);
            }
            th,td{
                padding:12px;
                border:1px solid #ccc;
            }
            th{
                background:#007bff;
                color:white;
            }
            a{
                display:inline-block;
                margin-top:20px;
                padding:10px 15px;
                background:#28a745;
                color:white;
                text-decoration:none;
                border-radius:5px;
            }
        </style>
    </head>
    <body>

        <h2>Student List</h2>

        <table>
            <tr>
                <th>ID</th>
                <th>Name</th>
            </tr>
            ${rows}
        </table>

        <a href="/">Back</a>

    </body>
    </html>
    `);
});

// ADD STUDENT
app.post("/students", (req, res) => {
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

    const newStudent = {
        id: data.length + 1,
        name: req.body.name
    };

    data.push(newStudent);

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    res.redirect("/students");
});

// UPDATE STUDENT (API)
app.put("/students/:id", (req, res) => {
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const id = parseInt(req.params.id);

    const student = data.find(s => s.id === id);

    if (!student) {
        return res.status(404).send("Student not found");
    }

    student.name = req.body.name;

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    res.send("Student Updated");
});

// DELETE STUDENT (API)
app.delete("/students/:id", (req, res) => {
    let data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const id = parseInt(req.params.id);

    data = data.filter(s => s.id !== id);

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    res.send("Student Deleted");
});

// 404 PAGE
app.use((req, res) => {
    res.status(404).send("<h1>404 Page Not Found</h1>");
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});