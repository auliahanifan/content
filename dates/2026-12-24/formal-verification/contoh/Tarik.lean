def tarik (saldo jumlah : Int) : Int :=
  if jumlah ≤ saldo then saldo - jumlah else saldo

theorem saldo_aman (saldo jumlah : Int)
    (awal : 0 ≤ saldo) : 0 ≤ tarik saldo jumlah := by
  unfold tarik
  split <;> omega

#print axioms saldo_aman
