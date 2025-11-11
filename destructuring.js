// array destructuring
const fullstack = ["frontend", "backend", "database"];
console.log(fullstack[0],fullstack[1],fullstack[2]);

const [f,b,d] = fullstack;
console.log(f,b,d);

// object destructuring
const peserta = {
    name: "Didi",
    age: 20,
    address: "Jakarta",
    lang: {main: "JavaScript", secondary: "Python"}
};
const {name, age, lang: mainLang} = peserta;
let {address} = peserta;
console.log(name, age, address);