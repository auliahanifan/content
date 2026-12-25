import { test } from "vitest"
import * as fc from "fast-check"
import { hargaAkhir } from "./harga"
import { hargaAkhir as aman } from "./harga-aman"

test("versi awal: tidak pernah negatif", async () => {
  await fc.assert(fc.property(fc.nat(), fc.nat(), (harga, diskon) => hargaAkhir(harga, diskon) >= 0))
})
test("versi aman: tidak pernah negatif", async () => {
  await fc.assert(fc.property(fc.nat(), fc.nat(), (harga, diskon) => aman(harga, diskon) >= 0))
})
