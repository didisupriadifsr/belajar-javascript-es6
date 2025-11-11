// Map
const peserta = new Map([
    [101, {name: "Didi", lastName: "Supri" }],
    [102, {name: "Eka", lastName: "Fani" }],
    [103, {name: "Eka", lastName: "wanti" }],
    [104, {name: "Eka", lastName: "Bayu" }]
]);

// get by id
console.log(peserta.get(102));
console.log(peserta.size);
console.log(peserta.has(103));

// Set, filter by unique value
const lang = new Set();
lang.add("JavaScript");
lang.add("Python");
lang.add("Java");
lang.add("JavaScript"); // duplicate, will be ignored
console.log('lang size : ' +lang.size);