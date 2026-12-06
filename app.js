
const express = require("express");

const app = express();

app.use(express.json());

let employees = [
    { id: 1, name: "Arvind" },
    { id: 2, name: "Rahul" }
];

// Home API
app.get("/", (req, res) => {
    res.send(`
        <h1>Employee Management Application</h1>
        <h2>Employee List</h2>
        <h2>Version 2.0</h2>
        <ul>
            ${employees.map(e => `<li>${e.id} - ${e.name}</li>`).join("")}
        </ul>
    `);
});

// Get Employees API
app.get("/employees", (req, res) => {
    res.json(employees);
});

// Add Employee API
app.post("/employees", (req, res) => {
    const employee = {
        id: employees.length + 1,
        name: req.body.name
    };

    employees.push(employee);
    res.json(employee);
});

// Export app for testing
module.exports = app;

// Start server only when running directly
if (require.main === module) {
    app.listen(3000, () => {
        console.log("Application running on port 3000");
    });
}
