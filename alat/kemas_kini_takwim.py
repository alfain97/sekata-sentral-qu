"""Jana takwim.js daripada Google Sheet "[RASMI] TAKWIM 2027 SeKATA".

Cara guna:
  1. Dalam Google Sheets: Fail > Muat turun > Microsoft Excel (.xlsx)
  2. python alat/kemas_kini_takwim.py "C:/laluan/TAKWIM 2027.xlsx"
  3. Muat semula laman web. takwim.js di folder laman akan diganti.
"""
import datetime as dt
import json
import pathlib
import re
import sys

import openpyxl

BULAN = ['JAN', 'FEB', 'MAC', 'APR', 'MEI', 'JUN', 'JUL', 'OGOS', 'SEP', 'OKT', 'NOV', 'DIS']
JENIS = {'Persekolahan': 's', 'Peristiwa Penting': 'p', 'Hujung Minggu': 'h', 'Sabtu Program': 'sp',
         'Cuti Umum': 'cu', 'Cuti Ganti': 'cg', 'Cuti Tambahan KPM': 'ct', 'Cuti Penggal': 'cp'}


def pecah(v):
    """Satu sel boleh ada beberapa aktiviti, dipisah baris baharu atau ruang panjang."""
    if v is None:
        return []
    out = []
    for bit in re.split(r'\n|\s{3,}', str(v)):
        bit = re.sub(r'\s+', ' ', bit).strip()
        if not bit:
            continue
        if out and bit[0] in '([':  # catatan dalam kurungan milik aktiviti sebelumnya
            out[-1] += ' ' + bit
        else:
            out.append(bit)
    return out


def main(xlsx):
    wb = openpyxl.load_workbook(xlsx, data_only=True)
    hari = []
    for nama in BULAN:
        ws = wb[nama]
        for r in ws.iter_rows(min_row=5, values_only=True):
            m, tarikh = r[0], r[1]
            if not isinstance(tarikh, dt.datetime):
                continue
            minggu = int(m) if isinstance(m, (int, float)) else 0
            label = re.sub(r'\s+', ' ', m).strip() if isinstance(m, str) else ''
            hari.append({
                'd': tarikh.strftime('%Y-%m-%d'),
                'j': JENIS.get((r[8] or '').strip(), 's'),
                'm': minggu, 'l': label,
                'u': [pecah(r[3]), pecah(r[4]), pecah(r[5]), pecah(r[6])],
                't': pecah(r[7]),
            })
    # padat: buang medan kosong
    rows = []
    for h in hari:
        rows.append([h['d'], h['j'], h['m'], h['l'], h['u'], h['t']])
    out = pathlib.Path(__file__).resolve().parent.parent / 'takwim.js'
    stamp = dt.date.today().strftime('%d.%m.%Y')
    out.write_text(
        '/* Dijana oleh alat/kemas_kini_takwim.py daripada "[RASMI] TAKWIM 2027 SeKATA" pada ' + stamp + '.\n'
        '   Jangan sunting dengan tangan: kemas kini Google Sheet, kemudian jana semula. */\n'
        'const TAKWIM_KEMASKINI = ' + json.dumps(stamp) + ';\n'
        'const TAKWIM = ' + json.dumps(rows, ensure_ascii=False, separators=(',', ':')) + ';\n',
        encoding='utf-8')
    print(f'{len(rows)} hari ditulis ke {out}')


if __name__ == '__main__':
    main(sys.argv[1])
