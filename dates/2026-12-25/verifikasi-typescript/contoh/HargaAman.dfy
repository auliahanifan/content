function HargaAkhir(harga: nat, diskon: nat): int
  ensures HargaAkhir(harga, diskon) >= 0
{
  if diskon > harga then 0 else harga - diskon
}
