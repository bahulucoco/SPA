# SPA – Aplikasi (PWA) Sistem Pemantauan Aduan

Aplikasi pembuka untuk Sistem Pemantauan Aduan (Unit Aduan, CPF Melaka).
Ia memasang ikon **SPA** pada skrin utama telefon / komputer dan membuka sistem SPA (Google Apps Script) dalam akaun MyGovUC.

- Tiada data aduan disimpan di sini atau pada peranti.
- Log masuk dan kawalan akses kekal pada sistem SPA: hanya akaun @moh.gov.my yang didaftarkan dalam SPA boleh masuk.

## Kandungan
| Fail | Kegunaan |
|---|---|
| `index.html` | Halaman pembuka (isi `URL_SPA`) |
| `manifest.webmanifest` | Maklumat aplikasi: nama, warna, ikon |
| `sw.js` | Service worker: simpan halaman pembuka & ikon |
| `icons/` | Ikon aplikasi, ikon iPhone, favicon dan logo |

## Tetapan
Dalam `index.html`, gantikan `GANTI_DENGAN_URL_WEB_APP_SPA` dengan URL web app SPA
(Apps Script → Deploy → Manage deployments → Web app URL, berakhir dengan `/exec`).
