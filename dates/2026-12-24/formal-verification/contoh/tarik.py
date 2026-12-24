saldo = 100_000

def tarik(jumlah):
    global saldo
    if saldo >= jumlah:
        saldo -= jumlah
        return "berhasil"
    return "ditolak"
