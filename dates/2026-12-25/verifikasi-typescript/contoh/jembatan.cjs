// Memanggil hasil terjemahan Dafny (dafny translate js --include-runtime HargaAman.dfy -o HargaAman) dari JavaScript/TypeScript.
const fs = require('fs'); const BigNumber = require('bignumber.js')
const {mod} = new Function('require', fs.readFileSync(process.argv[2], 'utf8') + '\nreturn {mod: _module}')(require)
const hargaAkhir = (h, d) => mod.__default.HargaAkhir(new BigNumber(h), new BigNumber(d)).toNumber()
console.log(hargaAkhir(100000, 20000), hargaAkhir(100000, 150000))
