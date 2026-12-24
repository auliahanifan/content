import tarik as bank

def test_saldo_cukup():
    bank.saldo = 100_000
    assert bank.tarik(100_000) == "berhasil"
    assert bank.saldo == 0

def test_saldo_kurang():
    bank.saldo = 50_000
    assert bank.tarik(100_000) == "ditolak"
    assert bank.saldo == 50_000

def test_tarik_dua_kali():
    bank.saldo = 100_000
    bank.tarik(100_000)
    assert bank.tarik(100_000) == "ditolak"
    assert bank.saldo == 0
