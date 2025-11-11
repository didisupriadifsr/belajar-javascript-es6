// traditional function
function greeting(name) {
    return `Hello, ${name}!`;
}

// modern arrow function
const farewell = (name) => `Goodbye, ${name}!`;

peserta = {
    name: "Didi",
    age: 20
};
const getPeserta = (peserta) => {
    peserta.all = 'name is ' + peserta.name + ' and age is ' + peserta.age;
    return peserta.all;
}

console.log(getPeserta(peserta));
console.log(greeting("Alice"));
console.log(farewell("Bob"));