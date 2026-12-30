"""Jana Buku Pengurusan digital untuk laman SeKATA Sentral-Qu.

Guna:  python alat/jana_buku.py "..\\BUKU PENGURUSAN SeKATA 2027 LENGKAP.pdf"
       (tambah nombor m/s di hujung, cth. 26 30 31, untuk menjana imej halaman itu sahaja)

Hasil:
  assets/buku/NNN.webp     halaman penuh (lebar 1240 px)
  assets/buku/t/NNN.webp   lakaran kecil (lebar 220 px)
  buku.js                  tajuk bab, tajuk halaman dan teks untuk carian

Versi web menyembunyikan data yang tidak sesuai untuk umum:
  - tandatangan Guru Besar (m/s 5 dan 6)
  - No. Fail Jabatan dalam Direktori Staf
PDF asal tidak diubah.
"""
import json
import re
import sys
from datetime import date
from pathlib import Path

import pymupdf
from PIL import Image, ImageDraw, ImageFont

AKAR = Path(__file__).resolve().parent.parent
LEBAR, LEBAR_K = 1240, 220

# m/s -> kawasan (titik PDF) yang ditutup
TUTUP = {
    5: [(46, 596, 152, 623)],      # tandatangan dalam Surat Penurunan Kuasa
    6: [(420, 721, 512, 751)],     # tandatangan Kata Alu-aluan
}

BAB = [  # [no, tajuk, m/s mula, m/s akhir]
    ['', 'Kulit & kandungan', 1, 3],
    ['01', 'Maklumat peribadi & surat kuasa', 4, 5],
    ['02', 'Kata alu-aluan & profil sekolah', 6, 8],
    ['03', 'Identiti, lagu & hala tuju', 9, 12],
    ['04', 'Direktori staf SeKATA', 13, 28],
    ['05', 'SeKATA 2027, aspirasi Guru Besar & RPM', 29, 41],
    ['06', 'Pengurusan organisasi', 42, 68],
    ['07', 'Pengurusan kurikulum', 69, 93],
    ['08', 'Pengurusan hal ehwal murid', 94, 109],
    ['09', 'Pengurusan kokurikulum', 110, 125],
    ['', 'Penutup, indeks & pengesahan', 126, 134],
]
TAJUK_TETAP = {1: 'Kulit hadapan', 2: 'Maklumat sekolah', 3: 'Kandungan', 8: 'Sejarah ringkas',
               9: 'Identiti dan nilai', 10: 'Lagu & ikrar murid', 11: 'Hala tuju',
               32: 'Aspirasi Guru Besar 2027', 33: 'Istimewa: RPM 2026–2035'}


def tajuk_halaman(p, n):
    if n in TAJUK_TETAP:
        return TAJUK_TETAP[n]
    L = [l.strip() for l in p.get_text().split('\n') if l.strip()]
    for k, l in enumerate(L):
        if re.match(r'BAB 0\d\s+•', l) and k + 1 < len(L):
            return L[k + 1]
    best = (0, '')
    for b in p.get_text('dict')['blocks']:
        for ln in b.get('lines', []):
            s = ''.join(sp['text'] for sp in ln['spans']).strip()
            sz = max((sp['size'] for sp in ln['spans']), default=0)
            if len(s) > 3 and sz > best[0]:
                best = (sz, s)
    return best[1]


def ayat(t):
    t = t.capitalize()
    for k in ['SeKATA', 'RPM', 'HEM', 'MYSG', 'MySG', 'AKP', 'JK', 'GB', '3K', 'C.E.K.A.P']:
        t = re.sub(r'\b' + re.escape(k.lower()) + r'\b', k, t, flags=re.I)
    return t.replace('Mysg', 'MySG').replace('Sekata', 'SeKATA')


def main(pdf, hanya=()):
    d = pymupdf.open(stream=Path(pdf).read_bytes(), filetype="pdf")  # salinan memori: selamat jika fail diganti semasa berjalan
    out = AKAR / 'assets' / 'buku'
    (out / 't').mkdir(parents=True, exist_ok=True)
    try:
        f = ImageFont.truetype('arialbd.ttf', 22)
    except OSError:
        f = ImageFont.load_default()
    hal = []
    for i, p in enumerate(d):
        n = i + 1
        z = LEBAR / p.rect.width
        px = p.get_pixmap(matrix=pymupdf.Matrix(z, z), alpha=False)
        im = Image.frombytes('RGB', (px.width, px.height), px.samples)
        dr = ImageDraw.Draw(im)
        kotak = list(TUTUP.get(n, []))
        teks = p.get_text()
        # No. Fail Jabatan: nilai di sebelah kanan label
        for r in p.search_for('NO. FAIL JABATAN'):
            kotak.append((r.x1 + 60, r.y0 - 4, r.x1 + 260, r.y1 + 4))
        for (x0, y0, x1, y1) in kotak:
            box = [round(x0 * z), round(y0 * z), round(x1 * z), round(y1 * z)]
            dr.rectangle(box, fill=(244, 245, 247))
            if 'NO. FAIL' in teks and n >= 13:
                dr.text((box[0] + 10, box[1] + 6), 'Tidak dipaparkan', fill=(150, 150, 160), font=f)
        if not hanya or n in hanya:
            im.save(out / f'{n:03d}.webp', quality=80, method=6)
            k = im.copy()
            k.thumbnail((LEBAR_K, LEBAR_K * 2))
            k.save(out / 't' / f'{n:03d}.webp', quality=72)
        bersih = re.sub(r'JP\s*\(SB\)\s*\S*', '', teks)
        # buang juga nilai No. Fail berformat lain (cth. A-12345): semua perkataan bernombor di kanan label
        for r in p.search_for('NO. FAIL JABATAN'):
            for w in p.get_text('words'):
                if w[0] > r.x1 and abs((w[1] + w[3]) / 2 - (r.y0 + r.y1) / 2) < 9 and re.search(r'\d', w[4]):
                    bersih = bersih.replace(w[4], '')
        bersih = re.sub(r'\s+', ' ', bersih).strip()
        hal.append([ayat(tajuk_halaman(p, n)), bersih])
        print(n, hal[-1][0])
    data = {'kemaskini': date.today().strftime('%d.%m.%Y'), 'bab': BAB, 'hal': hal}
    (AKAR / 'buku.js').write_text('const BUKU = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n',
                                  encoding='utf-8')
    print('Siap:', len(hal), 'halaman')


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else str(AKAR.parent / 'BUKU PENGURUSAN SeKATA 2027 LENGKAP.pdf'), {int(x) for x in sys.argv[2:]})
