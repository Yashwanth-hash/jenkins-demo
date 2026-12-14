
const greet = require("./app");

const result = greet("Yashwanth");

if (result === "Hello, Yashwanth! Welcome to Jenkins CI/CD.") {
    console.log("TEST PASSED");
} else {
    console.log("TEST FAILED");
    process.exit(1);
}
