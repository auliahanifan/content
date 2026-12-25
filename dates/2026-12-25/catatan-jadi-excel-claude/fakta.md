# Fakta: claude-rekap-excel (TH-233)
Diperbarui: 2026-12-25 · Status: Evergreen · Padahal: BENAR. Memakai ulang lembar claude-file-pptx (20 Des 2026), dibuka lagi 25 Des 2026.

1. Membuat file tersedia untuk semua pengguna (Free, Pro, Max, Ultra, Team, Enterprise) di web, desktop, dan HP. (Create and edit files with Claude, https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)
2. Excel dengan rumus: "Generate spreadsheets with working formulas and calculations by describing your needs." dan "Claude will produce an Excel file with proper formulas, formatting, and even charts to visualize your data." (sama)
3. Mekanisme: "This allows Claude to write and run code (for example Python or Javascript)."; "It uses common code packages to create documents, spreadsheets, and slides." (sama)
4. Paket Free: "Search the web, create files, and run code"; "Limited usage every 5 hours and every week". (https://claude.com/pricing)
5. "creating files will use more of your limit compared to normal chats with Claude." (nomor 1)
6. "You may need to review and refine Claude's outputs". File bisa diunduh langsung dari percakapan. (nomor 1)
7. Pengaturan: Settings > Capabilities, "Create and edit files" (tampilan baru) atau "Code execution and file creation" (lama); di Free menyala bawaan. (nomor 1)
8. Uji sendiri 25 Des 2026: hasil/prompt.txt + hasil/catatan-mentah.txt (10 catatan rekaan) ke Claude Sonnet lewat Claude Code, satu kali percobaan. Hasil: hasil/catatan-jualan.xlsx, sheet Penjualan 12 baris (2 catatan berisi dua barang), sheet Belum Lunas 5 baris, harga yang tidak tertulis kosong + alasan di kolom Perlu dicek, total berupa rumus =IF(OR(D2="",E2=""),"",D2*E2). Dihitung ulang di LibreOffice tanpa error; belum dibuka di Microsoft Excel. Belum diuji di akun Free.

Analogi aman: struk belanja yang memuat rincian, bukan hanya jumlah akhir.
Hindari: "pasti benar", "gratis tanpa batas", "Claude mengoperasikan Excel".
