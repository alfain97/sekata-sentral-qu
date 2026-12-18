"""Jana bertugas.js daripada Google Sheet "JADUAL BERTUGAS GURU 2027".

Cara guna:
  1. Dalam Google Sheets: Fail > Muat turun > Microsoft Excel (.xlsx)
  2. python alat/kemas_kini_bertugas.py "C:/laluan/JADUAL BERTUGAS GURU 2027.xlsx"
  3. Muat semula laman web. bertugas.js di folder laman akan diganti.

Tab yang dibaca: JADUAL PAGI dan JADUAL PETANG (baris tajuk lajur bermula dengan "MINGGU").
Nama guru dipadankan dengan senarai STAF dalam data.js supaya gambar guru dapat dipaparkan.
"""
import datetime as dt
import difflib
import json
import pathlib
import re
import sys

import openpyxl

LAMAN = pathlib.Path(__file__).resolve().parent.parent
SHEET = 'https://docs.google.com/spreadsheets/d/1wxdHb268XF14X5n76l-cm2sWiRw9Su-8O4_ndScdXYo/edit?usp=sharing'
TAHUN = 2027
BLN = {'jan': 1, 'feb': 2, 'mar': 3, 'mac': 3, 'apr': 4, 'may': 5, 'mei': 5, 'jun': 6, 'jul': 7,
       'aug': 8, 'ogo': 8, 'sep': 9, 'oct': 10, 'okt': 10, 'nov': 11, 'dec': 12, 'dis': 12}
BUANG = {'BIN', 'BINTI', 'BT', 'BTE', 'BINTE'}


def staf_data():
    teks = (LAMAN / 'data.js').read_text(encoding='utf-8')
    blok = teks[teks.index('const STAF = ['):teks.index('].map(')]
    return re.findall(r"\[\s*['\"](.+?)['\"]\s*,", blok)


def kunci(nama):
    s = nama.upper().replace('@', ' ').replace('.', ' ')
    s = re.sub(r'\bABD\b', 'ABDUL', s)
    s = re.sub(r'\bMUHAMMAD\b', 'MOHD', s)
    return ''.join(t for t in s.split() if t not in BUANG)


def pemadan(staf):
    k = [kunci(n) for n in staf]

    def cari(nama):
        sasaran = kunci(nama)
        skor = [(difflib.SequenceMatcher(None, sasaran, x).ratio(), i) for i, x in enumerate(k)]
        best, i = max(skor)
        if best < 0.8:
            print(f'  ! tiada padanan STAF untuk "{nama}" (skor {best:.2f}); nama dipapar tanpa gambar')
            return nama.title()
        return i + 1
    return cari


def tarikh(v):
    if isinstance(v, (dt.datetime, dt.date)):
        return v.strftime('%Y-%m-%d')
    m = re.match(r'\s*(\d{1,2})\s+([A-Za-z]{3})', str(v or ''))
    if not m:
        return ''
    return dt.date(TAHUN, BLN[m.group(2).lower()], int(m.group(1))).isoformat()


def bersih(v):
    return re.sub(r'\s+', ' ', str(v or '')).strip()


def lajur(hd, *awalan):
    """Indeks lajur pertama yang tajuknya bermula dengan salah satu awalan (atau None)."""
    for j, x in enumerate(hd):
        if any(x.upper().startswith(w) for w in awalan):
            return j
    return None


def sel(r, j):
    return bersih(r[j]) if j is not None and j < len(r) else ''


def baca(ws, cari):
    baris = list(ws.iter_rows(values_only=True))
    h = next(i for i, r in enumerate(baris) if bersih(r[0]).upper().startswith('MINGGU'))
    hd = [str(x or '') for x in baris[h]]
    lt = [j for j, x in enumerate(hd) if x.upper().startswith('TUGAS')]
    lk, lg, lp = lajur(hd, 'KUMPULAN'), lajur(hd, 'GILIRAN'), lajur(hd, 'PEMANTAU')
    lh, ls, lb = lajur(hd, 'HARI'), lajur(hd, 'SABTU'), lajur(hd, 'MBMMBI')
    ln, lc = lajur(hd, 'NILAI'), lajur(hd, 'CUTI DALAM', 'CATATAN')
    tugas = [bersih(' '.join(hd[j].split('\n')[1:])) for j in lt]
    minggu, nota = [], []
    for r in baris[h + 1:]:
        a = sel(r, 0)
        if a.upper().startswith('NOTA'):
            nota.append(re.sub(r'^Nota:\s*', '', a, flags=re.I))
            continue
        no = int(re.sub(r'\D', '', a) or 0)
        kump = sel(r, lk)
        if re.match(r'KUMPULAN\s*\d', kump, re.I):
            ahli = [cari(sel(r, j)) for j in lt if sel(r, j) not in ('', '–', '-')]
            catat = [] if lc is None or lc >= len(r) or not r[lc] else [bersih(x) for x in str(r[lc]).split('\n') if bersih(x)]
            minggu.append({'m': no, 'a': tarikh(r[1]), 'b': tarikh(r[2]), 'k': int(re.sub(r'\D', '', kump)),
                           'g': int(float(sel(r, lg) or 0)), 'p': sel(r, lp), 'ahli': ahli, 'bm': sel(r, lb),
                           'nilai': sel(r, ln), 'hari': int(float(sel(r, lh) or 0)) if lh is not None else 5,
                           'sabtu': tarikh(r[ls]) if ls is not None else '', 'catat': catat})
        elif tarikh(r[1]) and kump.upper().startswith('CUTI') or (tarikh(r[1]) and kump and lh is None):
            teks = re.sub(r'\(\s*tiada giliran[^)]*\)', '', kump, flags=re.I)
            teks = bersih(re.sub(r'^CUTI\s*[—–-]\s*', '', teks))
            minggu.append({'m': 0, 'tm': no, 'a': tarikh(r[1]), 'b': tarikh(r[2]), 'cuti': teks})
        elif a.upper().startswith('CUTI'):
            minggu.append({'m': 0, 'tm': 0, 'a': '', 'b': '', 'cuti': a})
    return tugas, minggu, nota


def main(xlsx):
    wb = openpyxl.load_workbook(xlsx, data_only=True)
    cari = pemadan(staf_data())
    tp, mp, np_ = baca(wb['JADUAL PAGI'], cari)
    tt, mt, nt = baca(wb['JADUAL PETANG'], cari)
    # gabung pagi & petang mengikut tarikh mula
    pt = {x['a']: x for x in mt}
    minggu = []
    for x in mp:
        y = pt.get(x['a'], {})
        if 'cuti' in x:
            minggu.append([0, x['a'], x['b'], x['cuti'], x['tm']])
        else:
            minggu.append([x['m'], x['a'], x['b'], [x['k'], x['g'], x['p'], x['ahli']],
                           [y.get('k', 0), y.get('g', 0), y.get('p', ''), y.get('ahli', [])],
                           x['bm'] or y.get('bm', ''), x['nilai'] or y.get('nilai', ''), x['hari'], x['sabtu'], x['catat']])
    nota = list(dict.fromkeys(np_ + nt))
    hari = dt.date.today().strftime('%d.%m.%Y')
    out = (f'/* Dijana oleh alat/kemas_kini_bertugas.py daripada "JADUAL BERTUGAS GURU 2027" pada {hari}.\n'
           '   Jangan sunting dengan tangan: kemas kini Google Sheet, kemudian jana semula.\n'
           '   minggu bertugas: [no takwim, mula, hingga, [kumpulan, giliran, pemantau, [ahli ikut Tugas 1..4]] pagi, [...] petang,\n'
           '                     MBMMBI, nilai, hari sekolah, Sabtu Program, [catatan cuti]]\n'
           '   minggu cuti: [0, mula, hingga, keterangan, no takwim]\n'
           '   ahli: nombor = indeks STAF dalam data.js; teks = nama tanpa padanan. */\n'
           f'const BERTUGAS_KEMASKINI = {json.dumps(hari)};\n'
           f'const BERTUGAS_SHEET = {json.dumps(SHEET)};\n'
           f'const BERTUGAS = {json.dumps({"tugas": {"pagi": tp, "petang": tt}, "nota": nota, "minggu": minggu}, ensure_ascii=False, separators=(",", ":"))};\n')
    (LAMAN / 'bertugas.js').write_text(out, encoding='utf-8', newline='\n')
    n = sum(1 for m in minggu if m[0])
    print(f'Siap: {n} minggu bertugas, {len(minggu) - n} baris cuti -> bertugas.js')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
