const fs = require('fs');
const path = require('path');

const ssDir = path.join(__dirname, 'storage', 'app', 'public', 'screenshots');

function img(file, caption) {
  const p = path.join(ssDir, file + '.png');
  if (!fs.existsSync(p)) return '<div style="background:#eee;padding:30px;text-align:center;color:#999;border-radius:6px;">Screenshot tidak tersedia</div>';
  const b64 = fs.readFileSync(p).toString('base64');
  return `
    <div class="ss-container">
      <p class="ss-label">${caption}</p>
      <img src="data:image/png;base64,${b64}" class="ss-img" alt="${file}">
    </div>`;
}

const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<title>Laporan Project - Tickets Secure Coding Lab</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1a1a2e;background:#f8f9fa;padding:40px;max-width:1100px;margin:0 auto;line-height:1.6}
  .cover{text-align:center;padding:80px 20px;background:#fff;border-radius:15px;box-shadow:0 10px 30px rgba(0,0,0,0.05);margin-bottom:50px;border-top:8px solid #0f3460}
  .cover h1{font-size:2.5em;color:#0f3460;margin-bottom:10px;font-weight:800}
  .cover h2{font-size:1.4em;color:#444;font-weight:500;margin-bottom:30px}
  .cover-info{display:inline-block;text-align:left;background:#f0f4ff;border-radius:12px;padding:30px 50px;border:1px solid #d0daff}
  .cover-info p{margin:10px 0;font-size:1.1em;color:#333}
  .cover-info span{font-weight:bold;color:#0f3460}
  
  .section{background:#fff;padding:40px;border-radius:15px;box-shadow:0 5px 20px rgba(0,0,0,0.03);margin-bottom:40px;border:1px solid #eee}
  .section-title{font-size:1.6em;color:#0f3460;border-left:6px solid #0f3460;padding-left:20px;margin-bottom:25px;font-weight:700;display:flex;align-items:center}
  
  .ss-container{margin-bottom:35px; page-break-inside:avoid; text-align:center}
  .ss-label{font-weight:600; color:#333; margin-bottom:10px; font-size:1em; display:block; text-align:left; border-bottom:1px solid #ddd; padding-bottom:5px}
  .ss-img{max-width:100%; max-height:85vh; border-radius:5px; border:1px solid #aaa; display:block; margin:0 auto}
  
  p{margin-bottom:12px; color:#333}
  ul, ol{margin-left:30px; margin-bottom:15px; color:#333}
  li{margin-bottom:6px}
  
  .flow{background:#1a1a2e;color:#e0e0e0;border-radius:8px;padding:20px;margin:20px 0;font-family:'Consolas','Monaco',monospace;font-size:0.9em;line-height:1.6;white-space:pre-wrap;border-left:5px solid #4ecca3}
  
  table{width:100%;border-collapse:collapse;margin:20px 0;background:#fff;border-radius:8px;overflow:hidden}
  th{background:#0f3460;color:#fff;padding:12px 15px;text-align:left;font-weight:600}
  td{border:1px solid #eee;padding:10px 15px;font-size:0.95em}
  tr:nth-child(even){background:#f9faff}
  
  .badge{display:inline-block;padding:4px 12px;border-radius:20px;font-size:0.85em;font-weight:600;margin-right:5px}
  .badge-secure{background:#d4edda;color:#155724;border:1px solid #c3e6cb}
  .badge-vulnerable{background:#f8d7da;color:#721c24;border:1px solid #f5c6cb}
  
  .highlight-box{background:#fff3cd;border-left:5px solid #ffc107;padding:20px;border-radius:8px;margin:20px 0}
  
  .footer{text-align:center;margin-top:60px;padding:40px;color:#888;font-size:0.9em;border-top:1px solid #eee}
  
  @media print{
    body{padding:0;background:#fff}
    .section{box-shadow:none;border:1px solid #eee;margin-bottom:20px;padding:20px}
    .cover{box-shadow:none;border:1px solid #eee;height:100vh;display:flex;flex-direction:column;justify-content:center}
    .ss-container{page-break-inside:avoid}
    .page-break{page-break-before:always}
  }
</style>
</head>
<body>

<div class="cover">
  <h1>LAPORAN PROJECT AKHIR</h1>
  <h2>Pembangunan Sistem Ticketing Berbasis Web</h2>
  <div class="cover-info">
    <p>Nama Lengkap : <span>Muhamad Azmi Naziyulloh</span></p>
    <p>Rombel &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: <span>PPLG XII-4</span></p>
    <p>Rayon &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: <span>Cibedug 1</span></p>
    <hr style="margin:15px 0; border:0; border-top:1px solid #d0daff">
    <p>Nama Project : <span>Tickets (Secure Coding Platform)</span></p>
    <p>Framework &nbsp;&nbsp;&nbsp;: <span>Laravel 12 (Modern PHP)</span></p>
    <p>Teknologi &nbsp;&nbsp;&nbsp;: <span>PHP 8.2, MySQL, Tailwind CSS, Blade</span></p>
    <p>Tanggal &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: <span>${new Date().toLocaleDateString('id-ID',{year:'numeric',month:'long',day:'numeric'})}</span></p>
  </div>
</div>

<div class="section">
  <div class="section-title">1. Deskripsi Singkat Project</div>
  <p>Project ini adalah aplikasi <strong>Tickets</strong> yang dibuat menggunakan framework Laravel 12. Fokus utama dari pembuatan aplikasi ini adalah untuk mempelajari sistem manajemen tiket sekaligus memahami teknik keamanan web (Secure Coding). Aplikasi ini dirancang untuk menunjukkan perbedaan antara kode yang aman dan kode yang memiliki celah keamanan.</p>
  <div class="highlight-box">
    <strong>Tujuan Utama:</strong> Mengimplementasikan fitur CRUD yang aman dan melakukan pengujian terhadap berbagai jenis serangan siber seperti XSS, SQL Injection, dan CSRF.
  </div>
</div>

<div class="section page-break">
  <div class="section-title">2. Daftar Halaman Utama</div>
  <p>Berikut adalah tampilan antarmuka pengguna pada modul-modul utama aplikasi:</p>
  
  ${img('ss_01_home', '4.1 Halaman Beranda (Landing Page)')}
  ${img('ss_02_login', '4.2 Halaman Login Sistem')}
  ${img('ss_03_dashboard', '4.3 Dashboard Pengguna')}
  ${img('ss_04_tickets', '4.4 Daftar Tiket Masuk')}
  ${img('ss_05_create_ticket', '4.5 Form Pembuatan Tiket Baru')}
</div>

<div class="section page-break">
  <div class="section-title">3. Lab Validasi Input (Input Validation)</div>
  <p>Modul ini menunjukkan pentingnya validasi data di sisi server (Server-Side Validation).</p>
  
  ${img('ss_06_validation_main', '3.1 Beranda Modul Validasi')}
  ${img('ss_08_validation_vulnerable', '3.2 Implementasi Tanpa Validasi (Vulnerable)')}
  ${img('ss_07_validation_secure', '3.3 Implementasi dengan Laravel Form Request (Secure)')}
</div>

<div class="section page-break">
  <div class="section-title">4. Lab XSS (Cross-Site Scripting)</div>
  <p>Mendemonstrasikan bagaimana script berbahaya dapat disuntikkan ke dalam aplikasi jika output tidak di-escape dengan benar.</p>
  
  ${img('ss_09_xss_main', '4.1 Beranda Modul XSS')}
  ${img('ss_10_xss_reflected', '4.2 Simulasi Reflected XSS')}
  ${img('ss_11_xss_stored', '4.3 Simulasi Stored XSS (Data Base)')}
</div>

<div class="section page-break">
  <div class="section-title">5. Lab SQL Injection (SQLi)</div>
  <p>Menunjukkan bahaya manipulasi query SQL dan perlindungan menggunakan Parameterized Queries / Eloquent ORM.</p>
  
  ${img('ss_12_sqli_main', '5.1 Beranda Modul SQL Injection')}
  ${img('ss_13_sqli_search', '5.2 Celah SQLi pada Fitur Pencarian')}
  ${img('ss_14_sqli_blind', '5.3 Simulasi Blind SQL Injection')}
</div>

<div class="section page-break">
  <div class="section-title">6. Lab CSRF & BAC (Access Control)</div>
  <p>Fokus pada keamanan sesi dan hak akses antar pengguna (IDOR/BAC).</p>
  
  ${img('ss_15_csrf_main', '6.1 Lab Cross-Site Request Forgery')}
  ${img('ss_16_csrf_attack', '6.2 Simulasi Serangan CSRF')}
  ${img('ss_17_bac_main', '6.3 Lab Broken Access Control (BAC)')}
  ${img('ss_18_bac_secure', '6.4 Akses Terkontrol (Policy-Based)')}
  ${img('ss_19_bac_vulnerable', '6.5 Celah IDOR (User bisa melihat data user lain)')}
</div>

<div class="section page-break">
  <div class="section-title">7. Lab File Upload & Security Testing</div>
  <p>Menangani ancaman upload file malware dan daftar periksa keamanan.</p>
  
  ${img('ss_20_fileupload_main', '7.1 Lab Upload File')}
  ${img('ss_21_fileupload_secure', '7.2 Validasi Ekstensi & MIME Type (Secure)')}
  ${img('ss_25_security_testing', '7.3 Modul Security Testing Checklist')}
</div>

<div class="section page-break">
  <div class="section-title">8. Panel Administrasi</div>
  <p>Fitur khusus untuk pengguna dengan peran Admin untuk mengelola sistem secara keseluruhan.</p>
  
  ${img('ss_22_admin_dashboard', '8.1 Statistik Dashboard Admin')}
  ${img('ss_23_admin_users', '8.2 Manajemen Akun Pengguna')}
</div>

<div class="section page-break">
  <div class="section-title">9. Arsitektur Folder & File Utama</div>
  <table>
    <tr><th>Lokasi File</th><th>Deskripsi Fungsi</th></tr>
    <tr><td><code>app/Http/Controllers/Lab/</code></td><td>Berisi logika semua modul lab keamanan.</td></tr>
    <tr><td><code>app/Http/Requests/</code></td><td>Definisi aturan validasi input (Secure Coding).</td></tr>
    <tr><td><code>app/Policies/</code></td><td>Logika otorisasi untuk mencegah IDOR/BAC.</td></tr>
    <tr><td><code>resources/views/lab/</code></td><td>Template Blade untuk perbandingan kode aman vs rentan.</td></tr>
    <tr><td><code>routes/web.php</code></td><td>Pusat pengaturan rute aplikasi.</td></tr>
  </table>
</div>

<div class="footer">
  <p><strong>Laporan Project Tickets - Muhamad Azmi Naziyulloh</strong></p>
  <p>Tugas Dokumentasi Pengembangan Aplikasi Berbasis Web.</p>
</div>

</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'Laporan_Project.html'), html, 'utf8');
console.log('Laporan Lengkap berhasil dibuat: Laporan_Project.html');
