//Arrow Function
const runTest = (testName) => {
  console.log(`🧪 Starting test: ${testName}`);
  console.log(`✅ Test Completed: ${testName}`);
};
runTest("Login Functionality");

const reportStatus = (testName, status) => {
console.log(`${testName} test has ${status}`);
};

reportStatus("Login", "PASSED");
reportStatus("Search", "FAILED")
reportStatus("Logout", "PASSED")

// Template Literals
let user = "John";
let browser = "Chromium"
let env = "Staging";
let totalTests = 5;

console.log(`Executing all ${totalTests} test cases in ${browser} in the ${env} environment.`);

// Destructuring

const config = { baseURL: "https://qa-app.com", timeout: 3000, retries: 2, browser2: "Firefox" };
const {browser2, timeout } = config;

console.log(`Browser: ${browser2}, Timeout: ${timeout}ms`);

// Spread Operator
const uiTests = ["Login Test", "Profile Update Test"];
const apiTests = ["API Response Test", "Token Validation Test"];
const securityTests = ["Auth Bypass Test", "Data Encryption Test"]
const allTests = [...uiTests, ...apiTests, ...securityTests, "Final Report Generation"];

console.log(allTests);

// Default Parameters
function executeTest(testName = "Unnamed Test", browser = "Chromium", timeout = 5000) {
  console.log(`Running ${testName} on ${browser} with ${timeout}ms timeout `);
}

executeTest();
executeTest("Login Flow", "Firefox", 6000);

//Enhanced Object Literals
const userName = {
    name: "QA_Admin",
    login(){
        return `${this.name} has logged in successfully!`;
    }
}
console.log(userName.login());