console.log("Hello, World! This is a Node.js application.");

const getData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const data = { message: "Data fetched successfully!" };
           //let data
            if (!data) {
                reject("No data found.");
            }
            resolve(data);
        }, 2000);
    });
};

getData()
    .then((data) => {
        console.log(data.message);
    })
    .catch((error) => {
        console.error("Error fetching data:", error);
    }); 

const sum = (a, b) => {
    return a + b;
};

const result = sum(5, 10);
console.log(`The sum of 5 and 10 is: ${result}`);
console.log("This is a simple Node.js application demonstrating asynchronous operations and basic functions.");
console.log("You can run this application using the command: npm start");