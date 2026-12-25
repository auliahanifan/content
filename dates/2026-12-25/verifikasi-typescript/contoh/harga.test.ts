import { test, expect } from "vitest"
import { hargaAkhir } from "./harga"

test("diskon biasa", () => {
  expect(hargaAkhir(100_000, 20_000)).toBe(80_000)
})
test("tanpa diskon", () => {
  expect(hargaAkhir(100_000, 0)).toBe(100_000)
})
