export const displayPeserta = (name="unknown", score=0, status = score >= 80 ? "LULUS" : "TIDAK LULUS") => {
  return `Nama: ${name}, Score: ${score}, Status: ${status}`;  
}

export const createPesertaMap = (pesertaList = []) => {
    const pesertaMap = new Map();
    for (const {id, nama, email, kelas, score} of pesertaList) {
        pesertaMap.set(email, {id, nama, email, kelas, score});
    }
    return pesertaMap;
}

export const getUniqueEmails = (pesertaList = []) => {
  // Set
  const uniqueEmailSet = new Set(pesertaList.map( peserta => peserta.email ));

  // Spread 
  return [...uniqueEmailSet];

}

export const getPesertaByClass = (pesertaList = [], kelas) => {
  const result = [];
  for (const peserta of pesertaList) {
      if (peserta.kelas === kelas) {
          result.push(peserta);
      }
  }
  return result;
}