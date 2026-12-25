"""Membuat catatan-jualan.xlsx. Jalankan: python3 buat_catatan_jualan.py
Lalu hitung ulang rumus di Excel/LibreOffice (Excel melakukannya otomatis saat dibuka)."""
import datetime as dt
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).with_name("catatan-jualan.xlsx")
L, B, DP, X = "Lunas", "Belum lunas", "DP", None

# tanggal (Des 2026), nama, barang, jumlah, harga satuan, status, perlu dicek, DP
ROWS = [
    (21, "Bu Rina", "Brownies", 2, 65000, L, X, X),
    (21, "Sinta", "Nastar", 3, 85000, X, "Status bayar: tertulis 'tf ya'. Sudah transfer atau baru mau transfer?", X),
    (21, "Pak Dedi", "Brownies", 1, 65000, B, "Tanggal: tertulis '(senin)', diisi Senin 21/12. Pastikan bukan Senin lain.", X),
    (22, "Mbak Yuni", "Kastengel", 2, 90000, DP, X, 100000),
    (22, "Bu Rina", "Nastar", 1, X, L, "Harga satuan tidak ditulis.", X),
    (23, "Pak Anton", "Brownies", 4, X, B, "Harga satuan tidak ditulis. Status: tertulis 'belum', dibaca belum bayar.", X),
    (23, "Dewi", "Nastar", 1, X, L, "Harga satuan tidak ditulis.", X),
    (23, "Dewi", "Kastengel", 1, X, L, "Harga satuan tidak ditulis.", X),
    (23, "Mas Eko", "Brownies", X, X, X, "Jumlah tertulis '?'. '195rb' tidak jelas total atau harga satuan. 'tf': sudah transfer atau belum?", X),
    (24, "Sinta", "Brownies", 1, X, B, "Harga satuan tidak ditulis.", X),
    (24, "Sinta", "Kastengel", 2, X, B, "Harga satuan tidak ditulis.", X),
    (24, "Bu Lilis", "Nastar", 5, X, X, "Harga: tertulis 'harga reseller?'. Status bayar tidak ditulis.", X),
]

MAXROW = 200                      # rumus mencakup baris 2-200 di sheet Penjualan
N_UNPAID, N_UNCLEAR = 20, 10      # tempat yang disediakan di sheet Belum Lunas
RP = '"Rp"#,##0'
TGL = "dd/mm/yyyy"
F = Font(name="Arial", size=10)
FB = Font(name="Arial", size=10, bold=True)
HEAD = PatternFill("solid", fgColor="D9E1F2")
CHECK = PatternFill("solid", fgColor="FFF2CC")
LINE = Border(bottom=Side(style="thin", color="D9D9D9"))

wb = Workbook()
ws = wb.active
ws.title = "Penjualan"

def put(sheet, r, c, v, font=F, fmt=None, fill=None, wrap=False):
    cell = sheet.cell(r, c, v)
    cell.font = font
    cell.alignment = Alignment(vertical="top", wrap_text=wrap)
    cell.border = LINE
    if fmt: cell.number_format = fmt
    if fill: cell.fill = fill
    return cell

def header(sheet, r, names):
    for c, n in enumerate(names, 1):
        put(sheet, r, c, n, FB, fill=HEAD, wrap=True)

header(ws, 1, ["Tanggal", "Nama", "Barang", "Jumlah", "Harga satuan", "Total",
               "Status bayar", "Perlu dicek", "Sudah DP"])
for r in range(2, MAXROW + 1):
    d = ROWS[r - 2] if r - 2 < len(ROWS) else None
    total = f'=IF(OR(D{r}="",E{r}=""),"",D{r}*E{r})'
    if d is None:                 # baris kosong siap isi, total sudah berumus
        for c, fmt in ((1, TGL), (5, RP), (9, RP)):
            ws.cell(r, c).number_format = fmt
            ws.cell(r, c).font = F
        ws.cell(r, 6, total).number_format = RP
        ws.cell(r, 6).font = F
        continue
    day, nama, barang, qty, price, status, note, dp = d
    vals = [dt.date(2026, 12, day), nama, barang, qty, price, total, status, note, dp]
    fmts = [TGL, None, None, "0", RP, RP, None, None, RP]
    for c, (v, fmt) in enumerate(zip(vals, fmts), 1):
        put(ws, r, c, v, fmt=fmt, wrap=(c == 8),
            fill=CHECK if note and (c == 8 or (c in (4, 5, 7) and v is None)) else None)

dv = DataValidation(type="list", formula1=f'"{L},{B},{DP}"', allow_blank=True)
ws.add_data_validation(dv)
dv.add(f"G2:G{MAXROW}")
for col, w in zip("ABCDEFGHI", (12, 13, 12, 8, 14, 13, 13, 58, 12)):
    ws.column_dimensions[col].width = w
ws.freeze_panes = "A2"
ws.auto_filter.ref = f"A1:I{len(ROWS) + 1}"

# ---------- Sheet 2: daftar otomatis mengikuti kolom Status bayar ----------
s = wb.create_sheet("Belum Lunas")
rng = lambda c: f"Penjualan!${c}$2:${c}${MAXROW}"
unpaid = f'(({rng("G")}="{B}")+({rng("G")}="{DP}"))'
unclear = f'(({rng("G")}="")*({rng("B")}<>""))'

def src_row(cond, n):   # nomor baris ke-n di Penjualan yang memenuhi syarat
    return f'_xlfn.AGGREGATE(15,6,ROW({rng("B")})/{cond},{n})'

def pull(col, key):
    ref = f"INDEX(Penjualan!${col}:${col},{key})"
    return f'=IF({key}="","",IF({ref}="","",{ref}))'

COLS = [("Tanggal", "A", TGL), ("Nama", "B", None), ("Barang", "C", None),
        ("Jumlah", "D", "0"), ("Harga satuan", "E", RP), ("Total", "F", RP)]

def block(top, n, cond, extra_names):
    header(s, top, [c[0] for c in COLS] + extra_names)
    first = top + 1
    for i in range(n):
        r = first + i
        key = f"$K{r}"    # kolom bantu tersembunyi: nomor baris sumber
        s.cell(r, 11, f'=IFERROR({src_row(cond, i + 1)},"")').font = F
        for c, (_, col, fmt) in enumerate(COLS, 1):
            put(s, r, c, pull(col, key), fmt=fmt)
    return first, first + n - 1

put(s, 1, 1, "Daftar belum lunas (termasuk yang baru DP)", Font(name="Arial", size=12, bold=True))
a, z = block(3, N_UNPAID, unpaid, ["Status bayar", "Sudah DP", "Sisa tagihan"])
for r in range(a, z + 1):
    key = f"$K{r}"
    put(s, r, 7, pull("G", key))
    put(s, r, 8, pull("I", key), fmt=RP)
    put(s, r, 9, f'=IF(OR({key}="",F{r}=""),"",F{r}-N(H{r}))', fmt=RP)
t = z + 1
put(s, t, 1, "Total sisa tagihan yang sudah bisa dihitung", FB)
put(s, t, 9, f"=SUM(I{a}:I{z})", FB, RP)
put(s, t + 1, 1, "Baris belum lunas yang belum ada total (belum masuk angka di atas)")
put(s, t + 1, 9, f'=COUNTIFS(B{a}:B{z},"?*",I{a}:I{z},"")')
put(s, t + 2, 1, f'=IF(SUMPRODUCT({unpaid}*1)>{N_UNPAID},"PERHATIAN: daftar penuh, ada baris yang tidak tampil.","")', FB)

u = t + 4
put(s, u, 1, "Status bayar belum jelas (belum dihitung sebagai belum lunas, cek dulu)", Font(name="Arial", size=12, bold=True))
c1, c2 = block(u + 1, N_UNCLEAR, unclear, ["Perlu dicek"])
for r in range(c1, c2 + 1):
    put(s, r, 7, pull("H", f"$K{r}"), wrap=True)
put(s, c2 + 1, 1, f'=IF(SUMPRODUCT({unclear}*1)>{N_UNCLEAR},"PERHATIAN: daftar penuh, ada baris yang tidak tampil.","")', FB)

for col, w in zip("ABCDEFGHI", (12, 13, 12, 8, 14, 13, 58, 12, 14)):
    s.column_dimensions[col].width = w
s.column_dimensions["K"].hidden = True
for sheet in (ws, s):
    sheet.page_setup.orientation = "landscape"
    sheet.page_setup.fitToHeight = 0
    sheet.sheet_properties.pageSetUpPr.fitToPage = True
s.print_area = f"A1:I{c2 + 1}"
wb.save(OUT)
print(OUT)
