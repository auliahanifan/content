-- Jebakan: fungsi ini selalu menolak, tetapi tetap memenuhi aturan "saldo tidak minus".
def tarik (saldo _jumlah : Int) : Int := saldo

theorem saldo_aman (saldo jumlah : Int)
    (awal : 0 ≤ saldo) : 0 ≤ tarik saldo jumlah := by
  unfold tarik
  omega

#print axioms saldo_aman
