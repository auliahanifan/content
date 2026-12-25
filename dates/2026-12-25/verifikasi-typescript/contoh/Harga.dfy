function HargaAkhir(harga: nat, diskon: nat): int
  ensures HargaAkhir(harga, diskon) >= 0
{
  harga - diskon
}
