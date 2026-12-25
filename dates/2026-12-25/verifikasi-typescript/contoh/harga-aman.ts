export function hargaAkhir(harga: number, diskon: number): number {
  if (diskon > harga) return 0
  return harga - diskon
}
