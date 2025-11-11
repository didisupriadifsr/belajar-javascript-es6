class Kalkulator {
    hitung(operasi, a, b) {
        switch (operasi) {
            case 'kali':
                return a * b;
            case 'tambah':
                return a + b;
            case 'kurang':
                return a - b;
            case 'bagi':
                return a / b;
            case 'modulo':
                return a % b;
            default:
                // Return a friendly message instead of throwing an error
                return "Operasi tidak ditemukan";
        }
    }

    modulo(a, b) {
        return a % b;
    }
}

module.exports = { Kalkulator };
// let kalkulator = new Kalkulator();

// console.log(kalkulator.hitung('tambah', 10, 20)); // 30
// console.log(kalkulator.hitung('modulo', 10, 3));  // 1
// console.log(kalkulator.hitung('akar', 9, 2));     // Operasi tidak ditemukan
// console.log(kalkulator.modulo(10, 3));            // 1
