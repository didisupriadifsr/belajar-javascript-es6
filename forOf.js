const peserta = [
    {
        firstName: "Andi", lastName: "Budi"
    },
    {
        firstName: "Caca", lastName: "Dudi"
    },
    {
        firstName: "Eka", lastName: "Fani"
    }
]

const fullNames = [];
for (const person of peserta) {
    fullNames.push(`${person.firstName} ${person.lastName}`);
}

console.log(fullNames);

//traditional
for (let i = 0; i < peserta.length; i++) {
    fullNames.push(`${peserta[i].firstName} ${peserta[i].lastName}`);
}
console.log('traditional' , fullNames);