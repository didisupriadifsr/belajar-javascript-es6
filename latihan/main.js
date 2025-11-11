
import { rawPesrta } from "./data/peserta.js";
import { displayPeserta, createPesertaMap } from "./utils/pesertaProcessor.js";
import { getUniqueEmails } from "./utils/pesertaProcessor.js";
import { getPesertaByClass } from "./utils/pesertaProcessor.js";
import { Validator } from "./utils/validator.js";

console.log("=== Daftar Peserta ===");
rawPesrta.forEach( peserta => {
    console.log(displayPeserta(peserta.nama, peserta.score));
});

// destructuring pada function parameter
console.log("\n=== Destructuring pada Function Parameter ===");

const pesertaMap = createPesertaMap(rawPesrta);
let budi = pesertaMap.get("budi@example.com");
console.log(displayPeserta(budi.nama, budi.score));

// display total raw data vs total unique emails
console.log("\n=== Display Total Raw vs Total Unique Emails ===");
console.log(`Total Raw Data :  ${rawPesrta.length}`);
console.log(`Total Unique Email : ${getUniqueEmails(rawPesrta).length}`);

// Get Peserta berdasarkan nama kelas
console.log("\n=== Get Peserta berdasarkan nama kelas ===");
const jsClassPeserta = getPesertaByClass(rawPesrta, "PHP");
jsClassPeserta.forEach( peserta => {
    console.log(displayPeserta(peserta.nama, peserta.score));
});

// Validator
const validator = new Validator(85,100);
let testValidScoreBudi = pesertaMap.get("budi@example.com");
console.log(validator.getValidationDetail(testValidScoreBudi.score));