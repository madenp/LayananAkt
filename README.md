# PAKAR - Pelayanan Aktif Kuliah Akademik Ringkas

PAKAR adalah sistem layanan administrasi akademik yang dirancang untuk mempermudah mahasiswa dalam mengajukan permohonan Surat Keterangan Aktif Kuliah secara digital dan efisien.

## 🚀 Fitur Utama

- **Menu Mahasiswa**: Integrasi dengan Google Forms untuk pengumpulan data permohonan yang terstruktur.
- **Menu Admin**: Dashboard khusus untuk memantau, mengedit, dan memperbarui status permohonan.
- **Integrasi WhatsApp**: Fitur pengiriman notifikasi otomatis ke WhatsApp mahasiswa mengenai status permohonan (Diterima/Siap Download).
- **Sistem Login**: Keamanan akses dashboard admin menggunakan autentikasi yang terhubung dengan Google Sheets.
- **Real-time Data**: Sinkronisasi data langsung dengan Google Sheets sebagai database utama.

## 🛠️ Teknologi yang Digunakan

- **Frontend**: 
  - HTML5 & CSS3 (Tailwind CSS)
  - React.js (via CDN)
  - Lucide Icons
- **Backend**:
  - Google Apps Script (GAS)
- **Database**:
  - Google Sheets

## 📂 Struktur Proyek

- `index.html`: Entry point aplikasi web.
- `app.js`: Logika frontend React, termasuk routing dan interaksi API.
- `Code.gs`: Skrip backend Google Apps Script untuk menangani request GET/POST dan autentikasi.
- `pakar_favicon...png`: Logo dan favicon aplikasi.

## ⚙️ Cara Deploy

1. **Google Sheets**:
   - Buat Google Sheet baru.
   - Buat sheet bernama `Login` dengan kolom `Username` dan `Password`.
   - Buat sheet permohonan (nama bebas) dengan kolom sesuai kebutuhan (Timestamp, Nama, NIM, No WA, dll).
2. **Google Apps Script**:
   - Salin isi `Code.gs` ke editor Google Apps Script (Extensions -> Apps Script).
   - Deploy sebagai **Web App** dengan akses "Anyone".
   - Salin URL Web App yang dihasilkan.
3. **Frontend**:
   - Buka `app.js`.
   - Ganti konstanta `API_URL` dengan URL Web App yang baru saja disalin.
   - Host file `index.html`, `app.js`, dan aset gambar ke layanan hosting (misal: GitHub Pages).

---
Developed by **@madenp_**
