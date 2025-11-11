

var x = 10;
const PHI = 3.14;
// const PHI = 3.15; // akan error karena redeclare constant
const peserta = ["andi", "budi"];
peserta.push("caca");
console.log(peserta);
// "let" adalah object scope, hanya berkerja di dalam blok {}
// "let" tidak mengijinkan redeclare variable yang sama dalam scope yang sama
{
    let x = 2;
}
console.log(x)
console.log(PHI)