const { time } = require("node:console");

// 1. Arrow Functions
// const greet = (name) => `Hello, ${name}`;
// console.log(greet)

//2. Template Literals -- easy string building
// New way
// let user = "John";
// let env = "staging";
// console.log(`Running test for ${user} in the ${env} environment`);

// 3. Destructuring -- quick access
// const testConfig= {
//     baseURL: `https://testapp.com`,
//     timeout: 30000,
//     retries: 3, 
//     browser: `chromium`
// }
//Old Way
//  const baseURL = testConfig.baseURL;
//  const timeout = testConfig.timeout;
//  console.log(baseURL, timeout);

// New Way
// const {baseURL, timeout} = testConfig;
// console.log(baseURL, timeout);

//4. Spread Operators -- use (...) to merge arrays and objects
const basicTests = ['login', 'logout'];
const advancedTests = ['api_test', 'performance_test'];

const allTests = [...basicTests, ...advancedTests, 'security_test'];
// console.log(allTests);

const defaultConfig = { timeout: 30000, retries: 3};
const customConfig = {...defaultConfig, browser: 'firefox'};
// console.log(customConfig);

// 5. Default Parameters -- smarter functions

const runTest = (testName, browser = 'chromium', timeout = 30000) => {
    return `Running ${testName} on ${browser} with ${timeout}ms timeout`
};
// console.log(runTest('login_test'));
// console.log(runTest('login_test', 'firefox'));

// 6. Enhanced Object Literals -- cleaner objects
const username = "test_user";
const password = "1234";

//Old Way
const user1= {
    username: username,
    password: password
};

// New Way
const user2 = {
    username,
    password
};
console.log(user1);
console.log(user2);



