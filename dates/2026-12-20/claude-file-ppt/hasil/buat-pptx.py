from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN
KREM=RGBColor(0xF5,0xEC,0xDD); COK=RGBColor(0x5B,0x3A,0x29); COK2=RGBColor(0x8B,0x5E,0x3C); TUA=RGBColor(0x2E,0x1E,0x16)
p=Presentation(); p.slide_width=Inches(13.333); p.slide_height=Inches(7.5)
blank=p.slide_layouts[6]
def bg(s,c):
    f=s.background.fill; f.solid(); f.fore_color.rgb=c
def tb(s,x,y,w,h,text,size,color,bold=False,align=PP_ALIGN.LEFT,font='Georgia'):
    t=s.shapes.add_textbox(Inches(x),Inches(y),Inches(w),Inches(h)); tf=t.text_frame; tf.word_wrap=True
    lines=text if isinstance(text,list) else [text]
    for i,l in enumerate(lines):
        para=tf.paragraphs[0] if i==0 else tf.add_paragraph()
        para.alignment=align; r=para.add_run(); r.text=l; r.font.size=Pt(size); r.font.color.rgb=color; r.font.bold=bold; r.font.name=font
        para.space_after=Pt(10)
    return t
def bar(s):
    r=s.shapes.add_shape(MSO_SHAPE.RECTANGLE,0,0,Inches(0.35),p.slide_height); r.fill.solid(); r.fill.fore_color.rgb=COK; r.line.fill.background()
def note(s,t): s.notes_slide.notes_text_frame.text=t
def content(no,judul,baris,catatan):
    s=p.slides.add_slide(blank); bg(s,KREM); bar(s)
    tb(s,0.9,0.5,11,0.5,f"{no:02d}",20,COK2,True,font='Arial')
    tb(s,0.9,1.0,11.5,1.3,judul,44,TUA,True)
    tb(s,0.9,2.6,11.5,4.5,baris,26,COK,font='Arial')
    note(s,catatan)
# 1 judul
s=p.slides.add_slide(blank); bg(s,COK)
tb(s,1,2.2,11.3,1.6,"Promosi Kedai Kopi di Instagram",54,KREM,True)
tb(s,1,4.5,11.3,0.8,"Panduan singkat untuk pemilik usaha kecil",26,RGBColor(0xE8,0xD5,0xB9),font='Arial')
c=s.shapes.add_shape(MSO_SHAPE.OVAL,Inches(10.6),Inches(5.3),Inches(1.6),Inches(1.6)); c.fill.solid(); c.fill.fore_color.rgb=COK2; c.line.fill.background()
note(s,"Sapa audiens. Jelaskan bahwa presentasi ini membahas cara promosi kedai kopi lewat Instagram dengan langkah yang bisa langsung dipraktikkan.")
content(2,"Masalah yang sering terjadi",["• Posting tidak rutin, lalu berhenti","• Foto menu bagus, tapi tanpa ajakan","• Tidak tahu post mana yang berhasil"],"Ajak audiens mengangkat tangan bila pernah mengalami salah satu masalah ini.")
content(3,"Tiga langkah promosi",["1. Tentukan satu ciri khas kedai","2. Tampilkan orang, bukan hanya produk","3. Selalu tutup dengan ajakan"],"Bahas tiap langkah dengan satu contoh dari kedai sendiri.")
content(4,"Contoh jadwal posting seminggu",["Senin: menu andalan   •   Rabu: proses seduh","Jumat: cerita pelanggan   •   Minggu: promo akhir pekan","Story setiap hari: suasana kedai"],"Tekankan bahwa jadwal ini contoh; sesuaikan dengan jam ramai kedai.")
content(5,"Cara mengukur hasil",["• Catat jangkauan dan simpan tiap post","• Tanyakan pelanggan tahu kedai dari mana","• Ulangi jenis post yang paling ramai"],"Sarankan audiens mencatat angka setiap minggu di satu tabel sederhana.")
s=p.slides.add_slide(blank); bg(s,COK)
tb(s,1,2.4,11.3,1.4,"Mulai minggu ini",54,KREM,True)
tb(s,1,3.9,11.3,1.2,["Pilih satu ciri khas, buat jadwal, lalu posting tiga kali."],28,RGBColor(0xE8,0xD5,0xB9),font='Arial')
note(s,"Tutup dengan ajakan konkret: buat jadwal posting minggu ini sebelum pulang.")
p.save("promosi-kedai-kopi.pptx")
