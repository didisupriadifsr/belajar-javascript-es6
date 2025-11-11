const delay = (ms) => new Promise((resolve => setTimeout(resolve, ms)));

const fetch = () => {
    return new Promise((resolve, rejct) => {
        setTimeout(() => resolve("Data fetched"), 2000);
    });
};

fetch().then((message) => console.log(message));
delay(5000).then(() => console.log("Hello after 500ms"));
