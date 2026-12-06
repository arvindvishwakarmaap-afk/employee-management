
const { test, before, after } = require("node:test");
const assert = require("node:assert");

const app = require("./app");

let server;
let baseUrl;

// Start temporary server before tests
before(async () => {
    server = app.listen(0);

    await new Promise((resolve) => {
        server.once("listening", resolve);
    });

    const port = server.address().port;
    baseUrl = `http://127.0.0.1:${port}`;
});

// Close server after tests
after(async () => {
    await new Promise((resolve, reject) => {
        server.close((err) => {
            if (err) reject(err);
            else resolve();
        });
    });
});

// Test 1: Get Employees
test("GET /employees should return employee list", async () => {
    const response = await fetch(`${baseUrl}/employees`);

    assert.strictEqual(response.status, 200);

    const data = await response.json();

    assert.strictEqual(data.length, 2);
    assert.strictEqual(data[0].name, "Arvind");
});

// Test 2: Add Employee
test("POST /employees should add new employee", async () => {
    const response = await fetch(`${baseUrl}/employees`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: "Amit"
        })
    });

    assert.strictEqual(response.status, 200);

    const data = await response.json();

    assert.strictEqual(data.name, "Amit");
    assert.strictEqual(data.id, 3);
});

// Test 3: Verify Added Employee
test("GET /employees should include newly added employee", async () => {
    const response = await fetch(`${baseUrl}/employees`);

    const data = await response.json();

    assert.strictEqual(data.length, 3);
    assert.strictEqual(data[2].name, "Amit");
});
