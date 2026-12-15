const enc = new TextEncoder();
const dec = new TextDecoder();
const FALLBACK_SECRET = 'idnet2021-fallback-secret-sementara';
const GITHUB_ASSET_BASE = 'https://raw.githubusercontent.com/idnet2021/idnet2021-payment/main';

/* KUSTOMISASI FORMAT ID PELANGGAN OTOMATIS (BISA DIUBAH SESUAI SELERA) */
const ID_PREFIX = 'IDN-';
const ID_RAND_LEN = 6;
const ID_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const WEB_MANIFEST = {
  name: 'IDNET2021 - Internet Solution',
  short_name: 'IDNET2021',
  icons: [
    { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
  ],
  theme_color: '#ffffff',
  background_color: '#ffffff',
  display: 'standalone'
};

const ICON_ASSET_PATHS = new Set([
  '/favicon.ico',
  '/favicon-16x16.png',
  '/favicon-32x32.png',
  '/favicon-48x48.png',
  '/apple-touch-icon.png',
  '/android-chrome-192x192.png',
  '/android-chrome-512x512.png'
]);

const FAVICON_HEAD_TAGS = `<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="48x48" href="/apple-touch-icon.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#ffffff">`;

const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${FAVICON_HEAD_TAGS}
<title>IDNET2021 Catatan</title>
<style>
*{box-sizing:border-box}
:root{--bg:#eef3f9;--surface:#fff;--ink:#0f172a;--muted:#64748b;--teal:#0d9488}
body{margin:0;background:var(--bg);color:var(--ink);font-family:'Segoe UI',Roboto,Arial,sans-serif;padding-bottom:52px}
.topbar{background:linear-gradient(125deg,#051c3b,#093b73 55%,#0c588d);color:#fff;padding:12px 16px 14px}
.topbar-inner{max-width:960px;margin:auto}
.brand-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.brand-link{display:flex;align-items:center;gap:8px;text-decoration:none;color:#fff}
.brand-logo{height:54px;width:auto;max-width:220px;object-fit:contain;display:block}
.isp-pill{padding:6px 12px;border-radius:999px;background:rgba(13,148,136,.28);border:1.5px solid #2dd4bf;color:#f0fdfa;font-weight:700;font-size:12px}
.greet-row{margin-top:10px;display:flex;align-items:center;justify-content:space-between;gap:10px}
.greet-row h1{margin:0;font-size:19px;font-weight:500}
.menu-btn{width:auto;margin:0;padding:4px 8px;background:transparent;color:#fff;border:0;font-size:21px;cursor:pointer}
main{max-width:960px;margin:auto;padding:12px 14px}
.panel,.card{background:var(--surface);padding:14px;border-radius:14px;margin:10px 0;box-shadow:0 3px 12px rgba(15,23,42,.06);border:1px solid #e6edf5}
input,select,button{width:100%;padding:11px 12px;margin:5px 0;border-radius:10px;border:1px solid #cbd5e1;font-size:14px;background:#fff;color:var(--ink)}
button{background:var(--teal);color:#fff;border:0;font-weight:700;cursor:pointer}
button.small{width:auto;padding:6px 10px;font-size:12px;margin:2px 4px 2px 0;border-radius:8px}
.secondary{background:#475569}
.danger{background:#dc2626}
.wa-btn{background:#16a34a}
.hidden{display:none!important}
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 12px}
.tab-btn{width:auto;margin:0;padding:8px 13px;border-radius:12px;background:#dce6f3;color:#1e293b;font-size:13px;font-weight:700}
.tab-btn.active{background:linear-gradient(135deg,#0d9488,#0f766e);color:#fff}
.kpi-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.kpi-grid.viewer-3{grid-template-columns:repeat(3,1fr)}
.kpi-card{border-radius:16px;padding:13px 14px;color:#fff;min-height:94px;display:flex;flex-direction:column;justify-content:center}
.kpi-1{background:linear-gradient(135deg,#063875,#14b8a6)}
.kpi-2{background:linear-gradient(135deg,#065460,#22c55e)}
.kpi-3{background:linear-gradient(135deg,#0d9488,#f97316)}
.kpi-4{background:linear-gradient(135deg,#063875,#22c55e)}
.kpi-label{font-size:12px;font-weight:600}
.kpi-val{margin:4px 0 0;font-size:20px;font-weight:800;word-break:break-word}
.kpi-sub{margin-top:4px;font-size:11px;line-height:1.35}
.section-box{background:#fff;border-radius:16px;margin:12px 0;overflow:hidden;border:1px solid #e2ebf5}
.section-head{background:#d7e5f7;color:#0f294a;padding:11px 14px;font-size:15px;font-weight:800}
.section-body{padding:6px 14px 12px}
.due-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 0;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
.due-left{display:flex;align-items:flex-start;gap:10px}
.due-num{font-size:14px;font-weight:800;color:#475569;min-width:22px;padding-top:1px}
.due-name{font-size:15px;font-weight:800}
.due-pkg{font-size:12.5px;color:#64748b}
.due-actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.pill-status{padding:4px 10px;border-radius:999px;font-size:11.5px;font-weight:800;color:#fff}
.pill-belum{background:#ef4444}
.pill-tunggakan{background:#f59e0b}
.warn-link{background:transparent;color:#0f172a;border:0;width:auto;margin:0;padding:4px 6px;font-size:12px}
.doc-btn{width:30px;height:30px;margin:0;padding:0;border-radius:7px;background:#2563eb}
.quick-stack{display:flex;flex-direction:column;gap:9px;padding-top:6px}
.quick-btn{margin:0;padding:12px 14px;border-radius:11px;text-align:left}
.q-blue{background:#2563eb}.q-green{background:#16a34a}.q-amber{background:#d97706}.q-purple{background:#7c3aed}
table{width:100%;border-collapse:collapse}
td,th{padding:8px 6px;border-bottom:1px solid #e2e8f0;text-align:left;vertical-align:top;font-size:13px}
.wrap{overflow:auto}.grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
small{color:var(--muted)}.badge-ok{color:#15803d;font-weight:700}.badge-due{color:#dc2626;font-weight:700}
.field-label{display:block;font-size:12.5px;font-weight:700;color:#334155;margin:6px 0 0}
.site-footer{position:fixed;left:0;right:0;bottom:0;background:#e5ecf5;border-top:1px solid #cbd5e1;padding:8px 14px;z-index:20}
.footer-inner{max-width:960px;margin:auto;display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#475569}
.online-dot{color:#16a34a;font-weight:700}

/* CETAK TAGIHAN JPG */
.invoice-form label{display:block;font-size:13px;font-weight:700;margin-top:9px;color:#334155}
.invoice-form input,.invoice-form select{margin-top:5px}
.invoice-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
.invoice-actions button{margin:0}
.download-btn{background:#2563eb}
.share-box{margin-top:12px;background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:10px}
.share-row{display:flex;gap:8px;align-items:center;margin-top:6px}
.share-row input{margin:0;flex:1;font-size:12.5px;background:#f8fafc}
.share-row button{width:auto;margin:0;padding:10px 14px;white-space:nowrap}
.preview-box{margin-top:18px;background:#f1f5f9;padding:12px;border-radius:12px}
.preview-box img{width:100%;height:auto;display:block;border-radius:8px;box-shadow:0 4px 14px rgba(15,23,42,.12)}
.preview-title{font-weight:800;margin:5px 0 10px}

/* TOMBOL MATA PASSWORD */
.password-wrap{position:relative;display:block;width:100%}
.password-wrap input{width:100%;padding-right:52px}
.password-toggle{position:absolute;right:7px;top:50%;transform:translateY(-50%);width:38px;height:34px;margin:0;padding:0;border:0;border-radius:8px;background:transparent;color:#334155;font-size:19px;cursor:pointer}
.password-toggle:hover{background:#e2e8f0}

@media(max-width:640px){
 .kpi-grid.viewer-3{grid-template-columns:1fr}
}
@media(max-width:480px){
 .invoice-actions,.grid{grid-template-columns:1fr}
 .brand-logo{max-width:175px;height:46px}
}
@media print{.tabs,.menu-btn,.site-footer,form,.no-print,.quick-stack{display:none!important}body{background:#fff;padding-bottom:0}}
</style>
</head>
<body>
<header class="topbar">
  <div class="topbar-inner">
    <div class="brand-row">
      <a href="#top" class="brand-link" onclick="page('dashboard');return false;">
        <img src="https://raw.githubusercontent.com/idnet2021/idnet2021-payment/refs/heads/main/file_0000000030a08207894fe9bb284b3744.png" alt="IDNET2021" class="brand-logo">
      </a>
      <span class="isp-pill">📶 ISP Billing System</span>
    </div>
    <div class="greet-row">
      <h1>Halo, <strong id="adminname">Admin</strong></h1>
      <button type="button" class="menu-btn" onclick="toggleNav()">☰</button>
    </div>
  </div>
</header>
<main>
  <section id="setup" class="panel hidden">
    <h3>Buat Admin Pertama</h3>
    <input id="setupkey" type="password" placeholder="SETUP KEY">
    <input id="newuser" placeholder="Username admin">
    <input id="newpass" type="password" placeholder="Password minimal 8 karakter">
    <button type="button" onclick="createAdmin()">Buat Admin</button>
    <p id="setupmsg"></p>
  </section>

  <section id="login" class="panel hidden">
    <h3>Login</h3>
    <input id="username" placeholder="Username">
    <input id="password" type="password" placeholder="Password">
    <button type="button" onclick="login()">Masuk</button>
    <p id="loginmsg"></p>
  </section>

  <section id="app" class="hidden">
    <nav id="mainnav" class="tabs">
      <button type="button" class="tab-btn active" data-tab="dashboard" onclick="page('dashboard')">⊞ Dashboard</button>
      <button type="button" class="tab-btn" data-tab="customers" onclick="page('customers')">👥 Pelanggan</button>
      <button type="button" class="tab-btn" data-tab="packages" onclick="page('packages')">📦 Paket</button>
      <button type="button" class="tab-btn" data-tab="payments" onclick="page('payments')">💳 Pembayaran</button>
      <button type="button" class="tab-btn admin-only" data-tab="expenses" onclick="page('expenses')">⊖ Pengeluaran</button>
      <button type="button" class="tab-btn" data-tab="arrears" onclick="page('arrears')">⚠ Tunggakan</button>
      <button type="button" class="tab-btn" data-tab="reports" onclick="page('reports')">📊 Laporan</button>
      <button type="button" class="tab-btn admin-only" data-tab="invoice" onclick="page('invoice')">📄 Cetak Tagihan JPG</button>
      <button type="button" class="tab-btn admin-only" data-tab="users" onclick="page('users')">👤 Kelola User</button>
      <button type="button" class="tab-btn" onclick="logout()">↪ Keluar</button>
    </nav>

    <div id="kpiGrid" class="kpi-grid">
      <div class="kpi-card kpi-1"><span class="kpi-label">Pelanggan Aktif</span><div id="totalcust" class="kpi-val">0</div></div>
      <div class="kpi-card kpi-2"><span class="kpi-label">Sudah Bayar (Bulan Ini)</span><div id="paidcount" class="kpi-val">0</div></div>
      <div class="kpi-card kpi-3"><span class="kpi-label">Belum Bayar (Bulan Ini)</span><div id="duecount" class="kpi-val">0</div></div>
      <div id="revenueCard" class="kpi-card kpi-4 admin-only"><span class="kpi-label">Pemasukan (Bulan Ini)</span><div id="revenue" class="kpi-val">Rp0</div><div id="revsub" class="kpi-sub">Terpakai: Rp0 • Sisa: Rp0</div></div>
    </div>

    <section id="dashboard" class="section-box">
      <div class="section-head">📊 Dashboard Tunggakan Bulan Ini</div>
      <div id="dashdue" class="section-body"></div>
    </section>

    <section id="quickActionsBox" class="section-box no-print admin-only">
      <div class="section-head">⚡ Aksi Cepat</div>
      <div class="section-body quick-stack">
        <button type="button" class="quick-btn q-blue" onclick="page('customers')">⊕ Tambah Pelanggan</button>
        <button type="button" class="quick-btn q-green" onclick="page('payments')">💳 Input Pembayaran</button>
        <button type="button" class="quick-btn q-amber" onclick="page('reports')">📄 Lihat Laporan</button>
        <button type="button" class="quick-btn q-purple" onclick="openInvoiceFromDash()">🎨 Buat & Cetak Tagihan JPG</button>
      </div>
    </section>

    <section id="customers" class="panel hidden">
      <h3>Data Pelanggan</h3>
      <form id="customerform" class="admin-only">
        <input type="hidden" id="cid">
        <label class="field-label" for="ccode">ID Pelanggan Unik (otomatis jika dikosongkan)</label>
        <input id="ccode" placeholder="Contoh: IDN-8K4M2P atau kostum sendiri">
        <input id="cname" placeholder="Nama pelanggan" required>
        <input id="cphone" placeholder="Nomor WhatsApp">
        <input id="caddress" placeholder="Alamat">
        <label class="field-label" for="cpackage">Paket Internet</label>
        <select id="cpackage"></select>
        <input id="cfee" type="number" placeholder="Biaya bulanan" required>
        <label class="field-label" for="cstart">Bulan Mulai Tagihan</label>
        <input id="cstart" type="month" required>
        <select id="cstatus"><option value="active">Aktif</option><option value="inactive">Nonaktif</option></select>
        <button id="csavebtn">Simpan pelanggan</button>
        <button type="button" class="secondary" onclick="resetCustomer()">Batal</button>
      </form>
      <input id="csearch" placeholder="Cari ID, nama, paket, atau alamat..." oninput="renderCustomers()">
      <div class="wrap"><table><thead><tr><th>No</th><th>ID & Nama</th><th>Paket</th><th>Biaya</th><th>Status</th><th class="admin-only">Aksi</th></tr></thead><tbody id="customerrows"></tbody></table></div>
    </section>

    <section id="packages" class="panel hidden">
      <h3>Paket Internet</h3>
      <form id="packageform" class="admin-only">
        <input type="hidden" id="pid">
        <input id="pname" placeholder="Nama paket" required>
        <input id="pspeed" placeholder="Kecepatan (misal: 10 Mbps)">
        <input id="pfee" type="number" placeholder="Harga bulanan" required>
        <input id="pdesc" placeholder="Keterangan">
        <button id="psavebtn">Simpan paket</button>
        <button type="button" class="secondary" onclick="resetPackage()">Batal</button>
      </form>
      <div id="packagerows"></div>
    </section>

    <section id="payments" class="panel hidden">
      <div class="admin-only">
        <h3>Catat Pembayaran</h3>
        <form id="paymentform">
          <select id="paycustomer" required></select>
          <input id="payamount" type="number" placeholder="Nominal pembayaran" required>
          <label class="field-label" for="paydate">Tanggal Pembayaran</label>
          <input id="paydate" type="date" required>
          <div class="grid">
            <div>
              <label class="field-label" for="paymonth">Bulan Tagihan</label>
              <input id="paymonth" type="month" required>
            </div>
            <div>
              <label class="field-label" for="paystatus">Status</label>
              <select id="paystatus"><option value="paid">Bayar (Lunas)</option><option value="unpaid">Belum Bayar (Tunggakan)</option></select>
            </div>
          </div>
          <select id="paymethod"><option value="Cash">Cash</option><option value="Transfer">Transfer</option></select>
          <input id="paynote" placeholder="Catatan">
          <button>Simpan pembayaran</button>
        </form>
      </div>
      <h3>Riwayat pembayaran</h3>
      <input id="psearch" placeholder="Cari nama pelanggan, bulan, status, atau metode..." oninput="renderPayments()">
      <div class="wrap"><table><thead><tr><th>No</th><th>Tanggal</th><th>Nama</th><th>Nominal</th><th class="admin-only">Aksi</th></tr></thead><tbody id="paymentrows"></tbody></table></div>
    </section>

    <section id="expenses" class="panel hidden admin-only">
      <h3>Catat Pengeluaran / Terpakai</h3>
      <form id="expenseform">
        <input id="expamount" type="number" placeholder="Nominal terpakai" required>
        <input id="expdate" type="date" required>
        <input id="expnote" placeholder="Keperluan" required>
        <button>Simpan pengeluaran</button>
      </form>
      <div id="expsummary"></div>
      <h3>Riwayat pengeluaran</h3>
      <div class="wrap"><table><thead><tr><th>Tanggal</th><th>Keperluan</th><th>Nominal</th><th>Aksi</th></tr></thead><tbody id="expenserows"></tbody></table></div>
    </section>

    <section id="arrears" class="panel hidden">
      <h3>Rekap Tunggakan Bulanan</h3>
      <input id="arrearmonth" type="month">
      <button type="button" onclick="loadArrears()">Tampilkan</button>
      <div id="arrearrows"></div>
    </section>

    <section id="reports" class="panel hidden">
      <h3>Laporan</h3>
      <input id="reportmonth" type="month">
      <button type="button" onclick="loadReport()">Tampilkan</button>
      <div id="reportdata"></div>
      <button type="button" class="secondary no-print" onclick="window.print()">Cetak</button>
    </section>

    <!-- MENU KELOLA USER (VIEW ONLY) -->
    <section id="users" class="panel hidden admin-only">
      <h3>👤 Kelola Akun User (Lihat Saja / View-Only)</h3>
      <p><small>Akun user hanya dapat melihat data tanpa bisa mengedit/menghapus, dan kolom Pemasukan Bulan Ini otomatis disembunyikan.</small></p>
      <form id="userform">
        <input id="vusername" placeholder="Username user (contoh: user)" required>
        <input id="vpassword" type="password" placeholder="Password minimal 8 karakter" required>
        <button type="submit">Simpan User</button>
      </form>
      <p id="usermsg"></p>
      <h3>Daftar Akun User</h3>
      <div class="wrap">
        <table>
          <thead><tr><th>No</th><th>Username</th><th>Hak Akses</th><th>Aksi</th></tr></thead>
          <tbody id="userrows"></tbody>
        </table>
      </div>
    </section>

    <!-- MENU INPUT & CETAK TAGIHAN JPG -->
    <section id="invoice" class="panel hidden admin-only">
      <h3>📄 Input & Cetak Tagihan Internet JPG</h3>
      <p><small>Pilih pelanggan untuk mengisi otomatis atau ketik manual, lalu buat gambar JPG & link preview untuk dikirim ke WhatsApp.</small></p>

      <form id="invoiceform" class="invoice-form">
        <label>Ambil data dari pelanggan (opsional)</label>
        <select id="invcustomer" onchange="fillInvoiceFromCustomer()">
          <option value="">-- Ketik Manual / Pilih Pelanggan --</option>
        </select>

        <label>ID pelanggan</label>
        <input id="invcode" placeholder="Contoh: IDN-8K4M2P">

        <label>Nama pelanggan</label>
        <input id="invname" placeholder="Contoh: Danu is" required>

        <label>Alamat pelanggan</label>
        <input id="invaddress" placeholder="Contoh: Duren sawit - Planet Bekasi" required>

        <label>Nomor WhatsApp</label>
        <input id="invphone" type="tel" placeholder="Contoh: +62 823-3139-1563">

        <div class="grid">
          <div>
            <label>Periode tagihan</label>
            <input id="invperiod" type="month" required>
          </div>
          <div>
            <label>Biaya tagihan (Rupiah)</label>
            <input id="invamount" type="number" min="1" placeholder="Contoh: 430000" required>
          </div>
        </div>

        <label>Status pembayaran</label>
        <select id="invstatus" onchange="syncInvoiceStatusUI()">
          <option value="LUNAS">LUNAS</option>
          <option value="BELUM BAYAR">BELUM BAYAR</option>
          <option value="TUNGGAKAN">TUNGGAKAN</option>
        </select>

        <div id="invpaidfields" class="grid">
          <div>
            <label>Metode pembayaran</label>
            <select id="invmethod">
              <option value="CASH">CASH</option>
              <option value="TRANSFER">TRANSFER</option>
              <option value="QRIS">QRIS</option>
              <option value="E-WALLET">E-WALLET</option>
            </select>
          </div>
          <div>
            <label>Tanggal pembayaran</label>
            <input id="invpaydate" type="date">
          </div>
        </div>

        <div id="invduefield">
          <label>Tanggal jatuh tempo</label>
          <input id="invdue" type="date">
        </div>

        <div class="invoice-actions">
          <button type="submit">🎨 Buat Tagihan JPG</button>
          <button type="button" class="secondary" onclick="resetInvoice()">↻ Reset Form</button>
        </div>
      </form>

      <div id="invoicepreview" class="preview-box hidden">
        <div class="preview-title">Hasil Tagihan JPG:</div>
        <img id="invoiceimage" alt="Preview tagihan IDNET2021">
        <div class="share-box">
          <label style="margin:0;font-size:12.5px;font-weight:700;color:#334155">Link Preview untuk Pelanggan:</label>
          <div class="share-row">
            <input id="invoiceshareurl" type="text" readonly placeholder="Membuat link preview...">
            <button type="button" class="secondary" onclick="copyShareUrl()">Salin Link</button>
          </div>
          <small id="invoicesharestatus">Link akan siap dibagikan ke pelanggan.</small>
        </div>
        <div class="invoice-actions">
          <button type="button" class="download-btn" onclick="downloadInvoice()">⬇ Download JPG</button>
          <button type="button" class="wa-btn" onclick="sendInvoiceWA()">💬 Kirim Pesan WA</button>
        </div>
        <div class="invoice-actions">
          <button type="button" class="secondary" onclick="resetInvoice()">Buat Tagihan Baru</button>
        </div>
        <p><small>Pelanggan cukup klik link preview di WhatsApp untuk melihat gambar tagihan langsung di browser.</small></p>
      </div>
    </section>
  </section>
</main>

<footer class="site-footer">
  <div class="footer-inner">
    <span>© 2021 <strong>IDNET2021</strong>. All rights reserved.</span>
    <span class="online-dot">● Online</span>
  </div>
</footer>

<script>
const $=id=>document.getElementById(id);
let customers=[],packages=[],payments=[],expenses=[],viewerUsers=[];
let currentUser={username:'Admin',role:'admin'};
let invoiceBlob=null;
let lastShareUrl='';
const today=new Date().toISOString().slice(0,10);
const monthNow=today.slice(0,7);
const NAMA_BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const NL=String.fromCharCode(10);

const isAdmin=()=>currentUser?.role==='admin';

function applyRoleUI(){
  const admin=isAdmin();
  document.querySelectorAll('.admin-only').forEach(el=>el.classList.toggle('hidden',!admin));
  $('kpiGrid').classList.toggle('viewer-3',!admin);
  const activeTab=document.querySelector('.tab-btn[data-tab].active')?.dataset?.tab||'dashboard';
  if(!admin&&(activeTab==='expenses'||activeTab==='invoice'||activeTab==='users')){
    page('dashboard');
  }
}

function isValidYM(ym){
  const s=String(ym||'');
  if(s.length!==7||s[4]!=='-')return false;
  const y=Number(s.slice(0,4));
  const m=Number(s.slice(5,7));
  return Number.isInteger(y)&&y>=1900&&y<=2999&&Number.isInteger(m)&&m>=1&&m<=12;
}
function digitsOnly(val){
  let out='';
  const s=String(val||'');
  for(let i=0;i<s.length;i++){
    const ch=s[i];
    if(ch>='0'&&ch<='9')out+=ch;
  }
  return out;
}
function safeSlug(val){
  let out='';
  const s=String(val||'pelanggan');
  for(let i=0;i<s.length;i++){
    const ch=s[i];
    const ok=(ch>='a'&&ch<='z')||(ch>='A'&&ch<='Z')||(ch>='0'&&ch<='9')||ch==='_'||ch==='-';
    out+=ok?ch:'_';
  }
  return out;
}

$('paydate').value=today;
$('paymonth').value=monthNow;
$('expdate').value=today;
$('cstart').value=monthNow;
$('arrearmonth').value=monthNow;
$('reportmonth').value=monthNow;
$('invdue').value=today;
$('invpaydate').value=today;
$('invperiod').value=monthNow;

const money=n=>'Rp'+Number(n||0).toLocaleString('id-ID');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const formatCustCode=c=>String(c?.customer_code||'').trim()||('IDN-'+String(Number(c?.id||0)).padStart(3,'0'));
const isPaid=p=>(p.status||'paid')!=='unpaid';
const payBulan=p=>isValidYM(p.billing_month)?p.billing_month:String(p.payment_date||'').slice(0,7);
const payTanggalBulan=p=>String(p.payment_date||'').slice(0,7);
const expBulan=x=>String(x.expense_date||'').slice(0,7);

function labelBulan(ym){
  if(!isValidYM(ym))return ym||'-';
  const y=Number(String(ym).slice(0,4));
  const m=Number(String(ym).slice(5,7));
  return (NAMA_BULAN[m-1]||m)+' '+y;
}
function formatTanggal(value){
  if(!value)return '-';
  const d=new Date(value+'T00:00:00');
  if(isNaN(d))return value;
  return d.getDate()+' '+NAMA_BULAN[d.getMonth()]+' '+d.getFullYear();
}

function findMatchingPackage(customer){
  if(!customer)return null;
  if(customer.package_id!=null&&customer.package_id!==''){
    const byId=packages.find(p=>Number(p.id)===Number(customer.package_id));
    if(byId)return byId;
  }
  const targetName=String(customer.package_name||'').trim().toLowerCase();
  if(!targetName)return null;
  return packages.find(p=>String(p.name||'').trim().toLowerCase()===targetName)||null;
}

function populatePackageSelect(selectedName='',selectedId=null){
  const normTarget=String(selectedName||'').trim().toLowerCase();
  const matched=packages.find(p=>
    (selectedId!=null&&selectedId!==''&&Number(p.id)===Number(selectedId))||
    (normTarget&&String(p.name||'').trim().toLowerCase()===normTarget)
  );
  const opts=['<option value="">Pilih paket</option>'];
  if(!matched&&String(selectedName||'').trim()){
    opts.push('<option value="'+esc(String(selectedName).trim())+'">'+esc(String(selectedName).trim())+' (Paket tersimpan)</option>');
  }
  for(const p of packages){
    opts.push('<option value="'+esc(p.name)+'">'+esc(p.name)+(p.speed?' ('+esc(p.speed)+')':'')+'</option>');
  }
  $('cpackage').innerHTML=opts.join('');
  if(matched){
    $('cpackage').value=matched.name;
  }else if(String(selectedName||'').trim()){
    $('cpackage').value=String(selectedName).trim();
  }else{
    $('cpackage').value='';
  }
}

function toggleNav(){$('mainnav').classList.toggle('hidden');}

async function api(path,opt={}){
  const r=await fetch('/api'+path,{...opt,headers:{'Content-Type':'application/json',...(opt.headers||{})}});
  const d=await r.json().catch(()=>({error:'Jawaban server tidak valid'}));
  if(!r.ok)throw Error(d.error||'Terjadi kesalahan');
  return d;
}
async function initialize(){
  try{
    const s=await api('/status');
    $('setup').classList.toggle('hidden',s.admin_exists);
    $('login').classList.toggle('hidden',!s.admin_exists);
    if(s.admin_exists){
      try{
        const me=await api('/me');
        currentUser={username:me.username||'Admin',role:me.role||'admin'};
        await openApp();
      }catch(e){}
    }
  }catch(e){
    $('setup').classList.remove('hidden');
    $('setupmsg').textContent=e.message;
  }
}
async function createAdmin(){
  try{
    await api('/setup',{method:'POST',body:JSON.stringify({
      setup_key:$('setupkey').value,
      username:$('newuser').value,
      password:$('newpass').value
    })});
    $('setupmsg').textContent='Admin berhasil dibuat. Silakan login.';
    $('setup').classList.add('hidden');
    $('login').classList.remove('hidden');
    $('username').value=$('newuser').value;
  }catch(e){$('setupmsg').textContent=e.message;}
}
async function login(){
  try{
    const res=await api('/login',{method:'POST',body:JSON.stringify({
      username:$('username').value,
      password:$('password').value
    })});
    currentUser={username:res.username||$('username').value||'User',role:res.role||'viewer'};
    await openApp();
  }catch(e){$('loginmsg').textContent=e.message;}
}
async function logout(){
  try{await api('/logout',{method:'POST'});}catch(e){}
  location.reload();
}
async function openApp(){
  $('setup').classList.add('hidden');
  $('login').classList.add('hidden');
  $('app').classList.remove('hidden');
  $('adminname').textContent=currentUser.username+(isAdmin()?'':' (User)');
  applyRoleUI();
  await refresh();
}
function page(id){
  if(!isAdmin()&&(id==='expenses'||id==='invoice'||id==='users'))id='dashboard';
  document.querySelectorAll('#app .panel,#app #dashboard').forEach(x=>x.classList.add('hidden'));
  $(id).classList.remove('hidden');
  document.querySelectorAll('.tab-btn[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===id));
}
function openInvoiceFromDash(){
  if(!isAdmin())return;
  page('invoice');
  syncInvoiceStatusUI();
}
function openInvoiceForCustomer(id){
  if(!isAdmin())return;
  page('invoice');
  $('invcustomer').value=String(id);
  fillInvoiceFromCustomer();
}
function syncInvoiceStatusUI(){
  const isLunas=String($('invstatus').value||'').toUpperCase()==='LUNAS';
  $('invpaidfields').classList.toggle('hidden',!isLunas);
  $('invduefield').classList.toggle('hidden',isLunas);
  $('invdue').required=!isLunas;
}
syncInvoiceStatusUI();

function fillInvoiceFromCustomer(){
  const id=Number($('invcustomer').value);
  if(!id){
    syncInvoiceStatusUI();
    return;
  }
  const c=customers.find(x=>Number(x.id)===id);
  if(!c)return;
  $('invcode').value=formatCustCode(c);
  $('invname').value=c.name||'';
  $('invaddress').value=c.address||'';
  $('invphone').value=c.phone||'';
  $('invamount').value=c.monthly_fee||'';
  const lastPay=payments.find(p=>Number(p.customer_id)===id);
  if(lastPay){
    $('invstatus').value=isPaid(lastPay)?'LUNAS':'BELUM BAYAR';
    $('invmethod').value=String(lastPay.method||'CASH').toUpperCase();
    if(lastPay.payment_date)$('invpaydate').value=lastPay.payment_date;
  }else{
    $('invstatus').value='BELUM BAYAR';
  }
  syncInvoiceStatusUI();
}
async function refresh(){
  const d=await api('/data');
  customers=d.customers||[];
  packages=d.packages||[];
  payments=d.payments||[];
  expenses=d.expenses||[];
  render();
  applyRoleUI();
  if(isAdmin())await loadUsers();
  await loadArrears();
  await loadReport();
}
async function loadUsers(){
  if(!isAdmin())return;
  try{
    const d=await api('/users');
    viewerUsers=d.users||[];
    $('userrows').innerHTML=viewerUsers.length?viewerUsers.map((u,idx)=>
      '<tr><td>'+(idx+1)+'</td><td><b>'+esc(u.username)+'</b></td><td>Lihat Saja (View-Only)</td>'+
      '<td><button type="button" class="small danger" onclick="deleteUser('+u.id+',\''+esc(u.username)+'\')">Hapus</button></td></tr>'
    ).join(''):'<tr><td colspan="4"><small>Belum ada akun user. Silakan buat di form di atas.</small></td></tr>';
  }catch(e){
    $('userrows').innerHTML='<tr><td colspan="4"><small>'+esc(e.message)+'</small></td></tr>';
  }
}
$('userform').addEventListener('submit',async e=>{
  e.preventDefault();
  if(!isAdmin())return;
  const uname=$('vusername').value.trim();
  const pass=$('vpassword').value;
  $('usermsg').textContent='';
  try{
    await api('/users',{method:'POST',body:JSON.stringify({username:uname,password:pass})});
    $('vusername').value='';
    $('vpassword').value='';
    $('usermsg').innerHTML='<span class="badge-ok">Akun user "'+esc(uname)+'" berhasil disimpan!</span>';
    await loadUsers();
  }catch(err){
    $('usermsg').innerHTML='<span class="badge-due">'+esc(err.message)+'</span>';
  }
});
async function deleteUser(id,uname){
  if(!isAdmin()||!confirm('Hapus akun user "'+uname+'"?'))return;
  try{
    await api('/users?id='+id,{method:'DELETE'});
    await loadUsers();
  }catch(e){alert(e.message);}
}
function sendReminderById(id){
  if(!isAdmin())return;
  const c=customers.find(x=>Number(x.id)===Number(id));
  if(!c)return;
  const phone=digitsOnly(c.phone).replace(/^0/,'62');
  const msg=encodeURIComponent('Halo '+c.name+' ('+formatCustCode(c)+'), pengingat tagihan internet IDNET2021 periode '+labelBulan(monthNow)+' sebesar '+money(c.monthly_fee||0)+'. Terima kasih.');
  if(phone)window.open('https://wa.me/'+phone+'?text='+msg,'_blank','noopener');
  else alert('Nomor WhatsApp '+c.name+' belum diisi.');
}
function renderCustomers(){
  const admin=isAdmin();
  const q=($('csearch')?.value||'').trim().toLowerCase();
  const list=customers.filter(c=>!q||
    formatCustCode(c).toLowerCase().includes(q)||
    String(c.name||'').toLowerCase().includes(q)||
    String(c.package_name||'').toLowerCase().includes(q)||
    String(c.address||'').toLowerCase().includes(q)||
    String(c.start_month||'').toLowerCase().includes(q));
  $('customerrows').innerHTML=list.map((c,idx)=>{
    const code=formatCustCode(c);
    const aksiTd=admin?('<td>'+
      '<button type="button" class="small" onclick="editCustomer('+c.id+')">Edit</button>'+
      '<button type="button" class="small" onclick="openInvoiceForCustomer('+c.id+')">JPG</button>'+
      '<button type="button" class="small danger" onclick="deleteCustomer('+c.id+')">Hapus</button></td>'):'';
    return '<tr><td>'+(idx+1)+'</td><td><small><b>'+esc(code)+'</b></small><br><b>'+esc(c.name)+'</b><br><small>'+esc(c.phone||'-')+' • '+esc(c.address||'-')+'</small>'+
    (c.start_month?'<br><small>Mulai tagih: '+esc(labelBulan(c.start_month))+'</small>':'')+'</td>'+
    '<td>'+esc(c.package_name||'-')+'</td><td>'+money(c.monthly_fee)+'</td>'+
    '<td>'+(c.status==='active'?'Aktif':'Nonaktif')+'</td>'+aksiTd+'</tr>';
  }).join('');
}
function renderPayments(){
  const admin=isAdmin();
  const q=($('psearch')?.value||'').trim().toLowerCase();
  const list=payments.slice(0,200).filter(p=>{
    if(!q)return true;
    const stText=isPaid(p)?'lunas':'belum bayar tunggakan';
    const bln=payBulan(p)||'';
    const blnLabel=labelBulan(bln).toLowerCase();
    return String(p.customer_name||'').toLowerCase().includes(q)||
      String(p.payment_date||'').toLowerCase().includes(q)||
      bln.toLowerCase().includes(q)||
      blnLabel.includes(q)||
      stText.includes(q)||
      String(p.method||'').toLowerCase().includes(q)||
      String(p.notes||'').toLowerCase().includes(q);
  });
  if(!list.length){
    $('paymentrows').innerHTML='<tr><td colspan="'+(admin?5:4)+'"><small>Tidak ada riwayat pembayaran yang cocok.</small></td></tr>';
    return;
  }
  $('paymentrows').innerHTML=list.map((p,idx)=>{
    const stLabel=isPaid(p)?'<span class="badge-ok">Lunas</span>':'<span class="badge-due">Belum Bayar</span>';
    const aksiTd=admin?('<td><button type="button" class="small danger" onclick="deletePayment('+p.id+')">Hapus</button></td>'):'';
    return '<tr><td>'+(idx+1)+'</td><td>'+esc(p.payment_date)+'</td><td>'+esc(p.customer_name||'-')+
      '<br><small>Bulan '+esc(payBulan(p)||'-')+' • '+stLabel+' • '+esc(p.method||'Cash')+'</small></td>'+
      '<td>'+money(p.amount)+'</td>'+aksiTd+'</tr>';
  }).join('');
}
function renderExpenses(){
  if(!isAdmin())return;
  const monthExpList=expenses.filter(x=>expBulan(x)===monthNow);
  const expTotal=monthExpList.reduce((a,x)=>a+Number(x.amount),0);
  const monthPaidList=payments.filter(p=>payBulan(p)===monthNow&&isPaid(p));
  const revTotal=monthPaidList.reduce((a,p)=>a+Number(p.amount),0);
  const remTotal=revTotal-expTotal;
  $('expsummary').innerHTML='<p><small>Bulan <b>'+esc(labelBulan(monthNow))+'</b> — Pemasukan: <b>'+money(revTotal)+'</b> | Terpakai: <b class="badge-due">'+money(expTotal)+'</b> | Sisa: <b class="'+(remTotal>=0?'badge-ok':'badge-due')+'">'+money(remTotal)+'</b></small></p>';
  $('expenserows').innerHTML=expenses.slice(0,100).map(x=>
    '<tr><td>'+esc(x.expense_date)+'</td><td>'+esc(x.notes||'-')+'<br><small>Bulan '+esc(expBulan(x)||'-')+'</small></td>'+
    '<td>'+money(x.amount)+'</td><td><button type="button" class="small danger" onclick="deleteExpense('+x.id+')">Hapus</button></td></tr>'
  ).join('');
}
function render(){
  const admin=isAdmin();
  const monthPaidList=payments.filter(p=>payBulan(p)===monthNow&&isPaid(p));
  const cashInMonthList=payments.filter(p=>payTanggalBulan(p)===monthNow&&isPaid(p));
  const paidSet=new Set(monthPaidList.map(p=>Number(p.customer_id)));
  const active=customers.filter(c=>c.status==='active');
  const dueList=active.filter(c=>!paidSet.has(Number(c.id)));
  const revTotal=monthPaidList.reduce((a,p)=>a+Number(p.amount),0);
  const cashInTotal=cashInMonthList.reduce((a,p)=>a+Number(p.amount),0);
  const expTotal=expenses.filter(x=>expBulan(x)===monthNow).reduce((a,x)=>a+Number(x.amount),0);
  $('totalcust').textContent=active.length;
  $('paidcount').textContent=paidSet.size;
  $('duecount').textContent=dueList.length;
  if(admin){
    $('revenue').textContent=money(revTotal);
    $('revsub').innerHTML='Terpakai: '+money(expTotal)+' • Sisa: '+money(revTotal-expTotal)+'<br>Kas masuk bln ini: '+money(cashInTotal);
  }

  const curPkg=$('cpackage').value;
  const editingCustId=Number($('cid').value||0);
  const editingCust=editingCustId?customers.find(x=>Number(x.id)===editingCustId):null;
  populatePackageSelect(curPkg||editingCust?.package_name||'',editingCust?.package_id??null);

  const curCust=$('paycustomer').value;
  $('paycustomer').innerHTML='<option value="">Pilih pelanggan aktif</option>'+active.map(c=>
    '<option value="'+c.id+'">'+esc(formatCustCode(c))+' - '+esc(c.name)+' ('+money(c.monthly_fee)+')</option>'
  ).join('');
  if(curCust)$('paycustomer').value=curCust;
  const curInvCust=$('invcustomer').value;
  $('invcustomer').innerHTML='<option value="">-- Ketik Manual / Pilih Pelanggan --</option>'+customers.map(c=>
    '<option value="'+c.id+'">'+esc(formatCustCode(c))+' - '+esc(c.name)+' ('+money(c.monthly_fee)+')</option>'
  ).join('');
  if(curInvCust)$('invcustomer').value=curInvCust;
  renderCustomers();
  renderPayments();
  renderExpenses();
  $('packagerows').innerHTML=packages.map(p=>
    '<div class="card"><b>'+esc(p.name)+'</b>'+(p.speed?' • <small>'+esc(p.speed)+'</small>':'')+' • '+money(p.monthly_fee)+
    (p.description?'<br><small>'+esc(p.description)+'</small>':'')+
    (admin?('<br><button type="button" class="small" onclick="editPackage('+p.id+')">Edit</button>'+
    '<button type="button" class="small danger" onclick="deletePackage('+p.id+')">Hapus</button>'):'')+'</div>'
  ).join('');
  $('dashdue').innerHTML=dueList.length?dueList.map((c,idx)=>{
    const pkg=findMatchingPackage(c);
    const subText=pkg?.speed?esc(pkg.speed):(c.package_name?esc(c.package_name):money(c.monthly_fee||0));
    const isArrears=payments.some(p=>Number(p.customer_id)===Number(c.id)&&!isPaid(p)&&!paidSet.has(Number(c.id)));
    const actionsHtml=admin?(
      '<button type="button" class="warn-link" onclick="sendReminderById('+c.id+')">🕒 Kirim Peringatan</button>'+
      '<button type="button" class="doc-btn" title="Cetak JPG" onclick="openInvoiceForCustomer('+c.id+')">📄</button>'
    ):'';
    return '<div class="due-item"><div class="due-left"><div class="due-num">'+(idx+1)+'.</div><div><div class="due-name">'+esc(c.name)+' <small>('+esc(formatCustCode(c))+')</small></div><div class="due-pkg">'+subText+'</div></div></div>'+
      '<div class="due-actions"><span class="pill-status '+(isArrears?'pill-tunggakan':'pill-belum')+'">'+
      (isArrears?'Tunggakan':'Belum Bayar')+'</span>'+actionsHtml+'</div></div>';
  }).join(''):'<p class="badge-ok">Semua '+active.length+' pelanggan aktif sudah lunas pada bulan '+esc(labelBulan(monthNow))+'.</p>';
}
function resetCustomer(){
  $('customerform').reset();
  $('cid').value='';
  $('ccode').value='';
  $('cstart').value=monthNow;
  populatePackageSelect('',null);
  $('csavebtn').textContent='Simpan pelanggan';
}
function editCustomer(id){
  if(!isAdmin())return;
  const c=customers.find(x=>Number(x.id)===Number(id));
  if(!c)return;
  $('cid').value=c.id;
  $('ccode').value=formatCustCode(c);
  $('cname').value=c.name;
  $('cphone').value=c.phone||'';
  $('caddress').value=c.address||'';
  populatePackageSelect(c.package_name||'',c.package_id??null);
  $('cfee').value=c.monthly_fee||0;
  $('cstart').value=isValidYM(c.start_month)?c.start_month:monthNow;
  $('cstatus').value=c.status||'active';
  $('csavebtn').textContent='Update pelanggan';
  page('customers');
}
function resetPackage(){
  $('packageform').reset();
  $('pid').value='';
  $('psavebtn').textContent='Simpan paket';
}
function editPackage(id){
  if(!isAdmin())return;
  const p=packages.find(x=>Number(x.id)===Number(id));
  if(!p)return;
  $('pid').value=p.id;
  $('pname').value=p.name;
  $('pspeed').value=p.speed||'';
  $('pfee').value=p.monthly_fee||0;
  $('pdesc').value=p.description||'';
  $('psavebtn').textContent='Update paket';
  page('packages');
}
$('cpackage').addEventListener('change',()=>{
  const target=String($('cpackage').value||'').trim().toLowerCase();
  const p=packages.find(x=>String(x.name||'').trim().toLowerCase()===target);
  if(p)$('cfee').value=p.monthly_fee;
});
$('paycustomer').addEventListener('change',()=>{
  const c=customers.find(x=>Number(x.id)===Number($('paycustomer').value));
  if(c&&Number(c.monthly_fee)>0)$('payamount').value=c.monthly_fee;
});
$('paydate').addEventListener('change',()=>{
  const ym=String($('paydate').value||'').slice(0,7);
  if(isValidYM(ym))$('paymonth').value=ym;
});

$('customerform').addEventListener('submit',async e=>{
  e.preventDefault();
  if(!isAdmin())return;
  const pkgName=String($('cpackage').value||'').trim();
  const matchedPkg=packages.find(p=>String(p.name||'').trim().toLowerCase()===pkgName.toLowerCase());
  const b={
    id:$('cid').value,
    customer_code:$('ccode').value.trim(),
    name:$('cname').value,
    phone:$('cphone').value,
    address:$('caddress').value,
    package_id:matchedPkg?Number(matchedPkg.id):null,
    package_name:matchedPkg?matchedPkg.name:pkgName,
    monthly_fee:Number($('cfee').value),
    start_month:$('cstart').value||monthNow,
    status:$('cstatus').value
  };
  try{
    await api('/customers',{method:b.id?'PUT':'POST',body:JSON.stringify(b)});
    resetCustomer();await refresh();
  }catch(e){alert(e.message);}
});
$('packageform').addEventListener('submit',async e=>{
  e.preventDefault();
  if(!isAdmin())return;
  const id=String($('pid').value||'').trim();
  const isEdit=!!id;
  const b={id,name:$('pname').value.trim(),speed:$('pspeed').value.trim(),monthly_fee:Number($('pfee').value),description:$('pdesc').value.trim()};
  try{
    await api('/packages',{method:isEdit?'PUT':'POST',body:JSON.stringify(b)});
    resetPackage();
    await refresh();
    alert(isEdit?'Paket berhasil diupdate & data pelanggan disinkronkan.':'Paket berhasil disimpan.');
  }catch(e){alert(e.message);}
});
$('paymentform').addEventListener('submit',async e=>{
  e.preventDefault();
  if(!isAdmin())return;
  const custId=Number($('paycustomer').value);
  const payDateVal=$('paydate').value;
  const rawMonth=String($('paymonth').value||payDateVal||'').slice(0,7);
  const billingMonth=isValidYM(rawMonth)?rawMonth:String(payDateVal||'').slice(0,7);
  const stVal=$('paystatus').value;

  const custObj=customers.find(c=>Number(c.id)===custId);
  const custCode=custObj?formatCustCode(custObj):('ID-'+custId);
  const custName=custObj?.name||'Pelanggan';

  const existingSameMonth=payments.filter(p=>
    Number(p.customer_id)===custId && payBulan(p)===billingMonth
  );
  if(existingSameMonth.length>0){
    const ok=confirm(
      'Peringatan! Pelanggan dengan ID '+custCode+' atas nama '+custName+
      ' sudah memiliki catatan pembayaran untuk tagihan bulan '+labelBulan(billingMonth)+
      ' ('+existingSameMonth.length+' data).'+NL+NL+'Tetap simpan pembayaran ini?'
    );
    if(!ok)return;
  }

  try{
    await api('/payments',{method:'POST',body:JSON.stringify({
      customer_id:custId,
      amount:Number($('payamount').value),
      payment_date:payDateVal,
      billing_month:billingMonth,
      status:stVal,
      method:$('paymethod').value,
      notes:$('paynote').value
    })});
    $('payamount').value='';
    $('paynote').value='';
    await refresh();
    alert('Pembayaran berhasil disimpan');
  }catch(e){alert(e.message);}
});
$('expenseform').addEventListener('submit',async e=>{
  e.preventDefault();
  if(!isAdmin())return;
  try{
    await api('/expenses',{method:'POST',body:JSON.stringify({
      amount:Number($('expamount').value),
      expense_date:$('expdate').value,
      notes:$('expnote').value
    })});
    $('expamount').value='';
    $('expnote').value='';
    await refresh();
    alert('Pengeluaran berhasil disimpan');
  }catch(e){alert(e.message);}
});
async function deleteCustomer(id){
  if(!isAdmin()||!confirm('Hapus pelanggan ini?'))return;
  try{await api('/customers?id='+id,{method:'DELETE'});await refresh();}
  catch(e){alert(e.message);}
}
async function deletePackage(id){
  if(!isAdmin()||!confirm('Hapus paket ini?'))return;
  try{await api('/packages?id='+id,{method:'DELETE'});await refresh();}
  catch(e){alert(e.message);}
}
async function deletePayment(id){
  if(!isAdmin()||!confirm('Hapus data pembayaran ini?'))return;
  try{await api('/payments?id='+id,{method:'DELETE'});await refresh();}
  catch(e){alert(e.message);}
}
async function deleteExpense(id){
  if(!isAdmin()||!confirm('Hapus data pengeluaran ini?'))return;
  try{await api('/expenses?id='+id,{method:'DELETE'});await refresh();}
  catch(e){alert(e.message);}
}
async function loadArrears(){
  try{
    const m=$('arrearmonth').value||monthNow;
    const d=await api('/arrears?month='+encodeURIComponent(m));
    const list=d.items||[];
    if(!list.length){
      $('arrearrows').innerHTML='<p class="badge-ok">Tidak ada tunggakan pada bulan '+esc(labelBulan(m))+' (semua lunas).</p>';
      return;
    }
    const rows=list.map((c,idx)=>
      '<tr><td>'+(idx+1)+'</td><td><small><b>'+esc(formatCustCode(c))+'</b></small><br>'+esc(c.name)+'<br><small>'+money(c.monthly_fee)+'/bln</small></td>'+
      '<td>'+esc(c.package_name||'-')+'</td><td><b>'+Number(c.months_count||1)+' bln</b><br>'+
      '<small class="badge-due">'+esc((c.unpaid_months||[]).join(', '))+'</small></td>'+
      '<td><b class="badge-due">'+money(c.total_due||c.monthly_fee)+'</b></td></tr>'
    ).join('');
    $('arrearrows').innerHTML='<p><small>Total tunggakan: <b class="badge-due">'+money(d.total_arrears||0)+'</b></small></p>'+
      '<div class="wrap"><table><tr><th>No</th><th>ID & Nama</th><th>Paket</th><th>Bulan</th><th>Total</th></tr>'+rows+'</table></div>';
  }catch(e){$('arrearrows').textContent=e.message;}
}
async function loadReport(){
  try{
    const admin=isAdmin();
    const m=$('reportmonth').value||monthNow;
    const d=await api('/report?month='+encodeURIComponent(m));
    const expTotal=Number(d.expense_total||0);
    const netTotal=Number(d.net_total!=null?d.net_total:(Number(d.total||0)-expTotal));
    const expRows=admin?(d.expenses||[]).map(x=>
      '<tr><td>'+esc(x.expense_date)+'</td><td>'+esc(x.notes||'-')+'</td>'+
      '<td><span class="badge-due">-'+money(x.amount)+'</span></td></tr>'
    ).join(''):'';
    const headingHtml=admin?('<h3>Total Lunas ('+esc(labelBulan(m))+'): '+money(d.total)+'</h3>'+
      '<p><small>'+d.count+' lunas • Terpakai: '+money(expTotal)+' • Sisa: '+money(netTotal)+'</small></p>'):
      ('<h3>Rekap Pembayaran Lunas ('+esc(labelBulan(m))+')</h3>'+
      '<p><small>'+d.count+' pelanggan lunas</small></p>');
    $('reportdata').innerHTML=headingHtml+
      '<div class="wrap"><table><tr><th>Tanggal</th><th>Nama / Keperluan</th><th>Nominal</th></tr>'+
      (d.items||[]).map(p=>'<tr><td>'+esc(p.payment_date)+'</td><td>'+esc(p.customer_name||'-')+'</td><td>'+money(p.amount)+'</td></tr>').join('')+
      expRows+'</table></div>';
  }catch(e){$('reportdata').textContent=e.message;}
}

/* ==========================================
   PEMBUAT GAMBAR TAGIHAN JPG IDNET2021
========================================== */

function roundedRect(ctx,x,y,w,h,r,fill,stroke){
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);
  ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
  if(fill){ctx.fillStyle=fill;ctx.fill();}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke();}
}
function canvasText(ctx,text,x,y,size,color,weight='normal',align='left'){
  ctx.font=weight+' '+size+'px Arial';
  ctx.fillStyle=color;
  ctx.textAlign=align;
  ctx.textBaseline='middle';
  ctx.fillText(String(text),x,y);
}
function drawClockIcon(ctx,cx,cy,r,color){
  ctx.save();
  ctx.strokeStyle=color;
  ctx.fillStyle=color;
  ctx.lineWidth=8;
  ctx.lineCap='round';
  ctx.beginPath();
  ctx.arc(cx,cy,r,0,Math.PI*2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx,cy-r*0.62);
  ctx.lineTo(cx,cy);
  ctx.lineTo(cx+r*0.48,cy);
  ctx.stroke();
  ctx.restore();
}
function loadInvoiceLogo(){
  return new Promise(resolve=>{
    const img=new Image();
    img.crossOrigin='anonymous';
    img.onload=()=>resolve(img);
    img.onerror=()=>resolve(null);
    img.src='https://raw.githubusercontent.com/idnet2021/idnet2021-payment/refs/heads/main/file_0000000030a08207894fe9bb284b3744.png';
  });
}
async function createInvoiceImage(data){
  const isLunas=String(data.status||'').toUpperCase()==='LUNAS';
  const canvasH=isLunas?1750:1720;
  const canvas=document.createElement('canvas');
  canvas.width=1024;
  canvas.height=canvasH;
  const ctx=canvas.getContext('2d');

  const bg=ctx.createLinearGradient(0,0,0,canvasH);
  bg.addColorStop(0,'#ffffff');
  bg.addColorStop(1,'#eaf5ff');
  ctx.fillStyle=bg;
  ctx.fillRect(0,0,1024,canvasH);

  const head=ctx.createLinearGradient(0,0,1024,250);
  head.addColorStop(0,'#063875');
  head.addColorStop(.55,'#0757bd');
  head.addColorStop(1,'#0789ec');
  ctx.fillStyle=head;
  ctx.fillRect(0,0,1024,250);

  const logo=await loadInvoiceLogo();
  if(logo){
    const maxW=520,maxH=150;
    const ratio=Math.min(maxW/logo.width,maxH/logo.height);
    const w=logo.width*ratio,h=logo.height*ratio;
    ctx.drawImage(logo,40,40,w,h);
  }else{
    canvasText(ctx,'IDNET2021',55,105,65,'#ffffff','bold');
  }

  ctx.fillStyle='rgba(255,255,255,.8)';
  ctx.fillRect(605,45,3,135);
  canvasText(ctx,'Payment Billing',650,85,43,'#ffffff','bold');
  canvasText(ctx,'Tagihan Internet Anda',650,140,29,'#ffffff','normal');

  ctx.beginPath();
  ctx.moveTo(0,220);
  ctx.bezierCurveTo(260,265,620,195,1024,225);
  ctx.lineTo(1024,285);
  ctx.bezierCurveTo(620,250,260,310,0,275);
  ctx.closePath();
  ctx.fillStyle='#08b9f2';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0,265);
  ctx.bezierCurveTo(300,305,650,250,1024,270);
  ctx.lineTo(1024,300);
  ctx.bezierCurveTo(650,285,300,335,0,300);
  ctx.closePath();
  ctx.fillStyle='#d9f3ff';
  ctx.fill();

  roundedRect(ctx,32,330,960,445,28,'#ffffff','#9cc9ed');
  const blue=ctx.createLinearGradient(32,330,992,430);
  blue.addColorStop(0,'#0750b5');
  blue.addColorStop(1,'#0788ed');
  roundedRect(ctx,32,330,960,96,28,blue,null);
  ctx.fillStyle=blue;
  ctx.fillRect(32,396,960,30);
  canvasText(ctx,'●',95,378,44,'#ffffff','bold','center');
  canvasText(ctx,'Informasi Pelanggan',165,378,42,'#ffffff','bold');

  const rows=[
    ['ID Pelanggan',data.code||'-'],
    ['Nama',data.name],
    ['Alamat',data.address],
    ['No. Telp',data.phone||'-']
  ];
  const rowY=[475,552,632,718];
  rows.forEach((r,i)=>{
    if(i>0){
      ctx.beginPath();
      ctx.moveTo(65,rowY[i]-38);
      ctx.lineTo(965,rowY[i]-38);
      ctx.strokeStyle='#dce9f5';
      ctx.lineWidth=2;
      ctx.stroke();
    }
    canvasText(ctx,r[0],145,rowY[i],33,'#111827','normal');
    canvasText(ctx,':',375,rowY[i],33,'#111827','bold');
    if(i===0){
      canvasText(ctx,r[1],415,rowY[i],33,'#063875','bold');
    }else if(i===2){
      ctx.font='30px Arial';
      const words=String(r[1]).split(' ');
      let line='',lines=[];
      words.forEach(word=>{
        const test=line?line+' '+word:word;
        if(ctx.measureText(test).width>540&&line){lines.push(line);line=word;}
        else line=test;
      });
      if(line)lines.push(line);
      lines.slice(0,2).forEach((v,j)=>canvasText(ctx,v,415,rowY[i]-14+j*36,30,'#111827','normal'));
    }else{
      canvasText(ctx,r[1],415,rowY[i],33,'#111827','normal');
    }
  });

  const detTop=805;
  roundedRect(ctx,32,detTop,960,295,28,'#ffffff','#9cc9ed');
  const detail=ctx.createLinearGradient(32,detTop,992,detTop+95);
  detail.addColorStop(0,'#0750b5');
  detail.addColorStop(1,'#0788ed');
  roundedRect(ctx,32,detTop,960,88,26,detail,null);
  ctx.fillStyle=detail;
  ctx.fillRect(32,detTop+58,960,30);
  canvasText(ctx,'▤',95,detTop+44,48,'#ffffff','bold','center');
  canvasText(ctx,'Rincian Tagihan',165,detTop+44,42,'#ffffff','bold');

  canvasText(ctx,'Periode Tagihan',155,detTop+136,34,'#111827');
  canvasText(ctx,':',465,detTop+136,34,'#111827','bold');
  canvasText(ctx,labelBulan(data.period),510,detTop+136,34,'#111827','bold');

  canvasText(ctx,'Biaya Tagihan',155,detTop+202,35,'#111827');
  canvasText(ctx,':',465,detTop+202,35,'#111827','bold');
  canvasText(ctx,money(data.amount),960,detTop+202,37,'#111827','bold','right');

  const totalGrad=ctx.createLinearGradient(32,detTop+236,992,detTop+295);
  totalGrad.addColorStop(0,'#b9e0ff');
  totalGrad.addColorStop(1,'#d8edff');
  roundedRect(ctx,35,detTop+236,954,56,0,totalGrad,null);
  canvasText(ctx,'Total Tagihan',72,detTop+264,38,'#063875','bold');
  roundedRect(ctx,600,detTop+241,375,46,14,'#063875',null);
  canvasText(ctx,money(data.amount),955,detTop+264,37,'#ffffff','bold','right');

  const stBoxTop=1125;
  if(isLunas){
    const stPillGrad=ctx.createLinearGradient(70,stBoxTop+50,954,stBoxTop+160);
    stPillGrad.addColorStop(0,'#15803d');
    stPillGrad.addColorStop(1,'#22c55e');
    roundedRect(ctx,32,stBoxTop,960,235,26,'#e8f8ec','#16a34a');
    canvasText(ctx,'Status Pembayaran',512,stBoxTop+33,34,'#15803d','bold','center');
    roundedRect(ctx,72,stBoxTop+57,880,104,24,stPillGrad,null);
    canvasText(ctx,'LUNAS',512,stBoxTop+111,76,'#ffffff','bold','center');
    canvasText(ctx,'Tanggal Pembayaran : '+formatTanggal(data.payDate||today),512,stBoxTop+197,32,'#111827','bold','center');

    roundedRect(ctx,32,stBoxTop+250,960,145,24,'#fff1f2','#ef4444');
    canvasText(ctx,'Metode Pembayaran',512,stBoxTop+281,33,'#0f294a','bold','center');
    roundedRect(ctx,255,stBoxTop+307,514,68,24,'#063875',null);
    canvasText(ctx,String(data.method||'CASH').toUpperCase(),512,stBoxTop+342,42,'#ffffff','bold','center');
  }else{
    const stPillGrad=ctx.createLinearGradient(70,stBoxTop+40,954,stBoxTop+150);
    stPillGrad.addColorStop(0,'#b91c1c');
    stPillGrad.addColorStop(1,'#ef4444');
    roundedRect(ctx,32,stBoxTop,960,185,26,'#fff1f2','#ef4444');
    canvasText(ctx,'Status Pembayaran',512,stBoxTop+33,34,'#b91c1c','bold','center');
    roundedRect(ctx,72,stBoxTop+57,880,104,24,stPillGrad,null);
    canvasText(ctx,String(data.status||'BELUM BAYAR').toUpperCase(),512,stBoxTop+111,68,'#ffffff','bold','center');

    roundedRect(ctx,32,stBoxTop+205,960,175,25,'#ffe5e5','#ef4444');
    drawClockIcon(ctx,135,stBoxTop+293,48,'#dc2626');
    ctx.fillStyle='#dc2626';
    ctx.fillRect(235,stBoxTop+233,3,120);
    canvasText(ctx,'Tanggal Jatuh Tempo',285,stBoxTop+263,34,'#111827','bold');
    canvasText(ctx,formatTanggal(data.due),285,stBoxTop+323,46,'#b91c1c','bold');
  }

  const footTop=isLunas?1540:1525;
  const footH=canvasH-footTop;
  const foot=ctx.createLinearGradient(0,footTop-20,1024,canvasH);
  foot.addColorStop(0,'#063875');
  foot.addColorStop(.6,'#075fc7');
  foot.addColorStop(1,'#00a8e8');
  ctx.fillStyle=foot;
  ctx.fillRect(0,footTop,1024,footH);

  ctx.beginPath();
  ctx.moveTo(0,footTop);
  ctx.bezierCurveTo(250,footTop-45,650,footTop+45,1024,footTop-10);
  ctx.lineTo(1024,footTop+40);
  ctx.bezierCurveTo(650,footTop+85,250,footTop,0,footTop+48);
  ctx.closePath();
  ctx.fillStyle='#12c6f2';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0,footTop+38);
  ctx.bezierCurveTo(250,footTop-5,650,footTop+75,1024,footTop+28);
  ctx.lineTo(1024,footTop+65);
  ctx.bezierCurveTo(650,footTop+108,250,footTop+38,0,footTop+82);
  ctx.closePath();
  ctx.fillStyle='#d9f3ff';
  ctx.fill();

  canvasText(ctx,'Terima kasih telah menggunakan layanan',512,footTop+115,32,'#ffffff','bold','center');
  canvasText(ctx,'internet dari IDNet 2021',512,footTop+160,32,'#ffffff','bold','center');

  return new Promise((resolve,reject)=>{
    canvas.toBlob(blob=>{
      if(!blob){reject(new Error('Gagal membuat gambar JPG.'));return;}
      resolve({blob,url:URL.createObjectURL(blob)});
    },'image/jpeg',.95);
  });
}

async function createShareLink(data){
  const res=await api('/invoice-shares',{
    method:'POST',
    body:JSON.stringify({
      customer_code:data.code||'',
      name:data.name,
      address:data.address,
      phone:data.phone||'-',
      period:data.period,
      amount:Number(data.amount),
      status:data.status,
      method:data.method||'',
      pay_date:data.payDate||'',
      due_date:data.due||''
    })
  });
  return res.share_url||'';
}

$('invoiceform').addEventListener('submit',async e=>{
  e.preventDefault();
  if(!isAdmin())return;
  const statusVal=$('invstatus').value;
  const isLunas=String(statusVal||'').toUpperCase()==='LUNAS';
  const data={
    code:$('invcode').value.trim(),
    name:$('invname').value.trim(),
    address:$('invaddress').value.trim(),
    phone:$('invphone').value.trim(),
    period:$('invperiod').value.trim(),
    amount:Number($('invamount').value),
    status:statusVal,
    method:isLunas?$('invmethod').value:'',
    payDate:$('invpaydate').value,
    due:$('invdue').value
  };
  if(!data.name||!data.address||!data.period||!data.amount||data.amount<=0||(!isLunas&&!data.due)){
    alert('Mohon lengkapi semua data wajib.');
    return;
  }
  const btn=$('invoiceform').querySelector('button[type="submit"]');
  btn.disabled=true;
  btn.textContent='Sedang membuat JPG...';
  lastShareUrl='';
  $('invoiceshareurl').value='';
  $('invoicesharestatus').textContent='Menyimpan link preview...';
  try{
    if(invoiceBlob?.url)URL.revokeObjectURL(invoiceBlob.url);
    invoiceBlob=await createInvoiceImage(data);
    $('invoiceimage').src=invoiceBlob.url;
    $('invoicepreview').classList.remove('hidden');
    $('invoicepreview').scrollIntoView({behavior:'smooth',block:'start'});
    try{
      lastShareUrl=await createShareLink(data);
      $('invoiceshareurl').value=lastShareUrl;
      $('invoicesharestatus').textContent='Link siap disalin atau dikirim ke WhatsApp.';
    }catch(shareErr){
      $('invoicesharestatus').textContent='Gagal membuat link: '+(shareErr.message||'Coba lagi');
    }
  }catch(err){
    alert(err.message||'Gagal membuat gambar.');
  }finally{
    btn.disabled=false;
    btn.textContent='🎨 Buat Tagihan JPG';
  }
});

async function copyShareUrl(){
  const val=$('invoiceshareurl').value.trim()||lastShareUrl;
  if(!val){
    alert('Link preview belum tersedia.');
    return;
  }
  try{
    await navigator.clipboard.writeText(val);
    $('invoicesharestatus').textContent='Link preview berhasil disalin!';
  }catch(e){
    $('invoiceshareurl').select();
    document.execCommand('copy');
    $('invoicesharestatus').textContent='Link preview berhasil disalin!';
  }
}
function downloadInvoice(){
  if(!invoiceBlob?.url){
    alert('Buat gambar tagihan terlebih dahulu.');
    return;
  }
  const a=document.createElement('a');
  a.href=invoiceBlob.url;
  a.download='Tagihan_IDNET2021_'+safeSlug($('invname').value.trim()||'pelanggan')+'.jpg';
  document.body.appendChild(a);
  a.click();
  a.remove();
}
function sendInvoiceWA(){
  const code=$('invcode').value.trim();
  const name=$('invname').value.trim()||'Pelanggan';
  const period=labelBulan($('invperiod').value.trim()||monthNow);
  const amount=money(Number($('invamount').value||0));
  const status=$('invstatus').value||'LUNAS';
  const isLunas=String(status).toUpperCase()==='LUNAS';
  const idBaris=code?('• ID Pelanggan: '+code+NL):'';
  const infoBaris=isLunas
    ?('• Tanggal Bayar: '+formatTanggal($('invpaydate').value)+NL+'• Metode: '+($('invmethod').value||'CASH'))
    :('• Jatuh Tempo: '+formatTanggal($('invdue').value));
  const linkVal=$('invoiceshareurl').value.trim()||lastShareUrl;
  const linkBaris=linkVal?(NL+'• Lihat Tagihan JPG: '+linkVal):'';
  const phone=digitsOnly($('invphone').value).replace(/^0/,'62');
  const text=encodeURIComponent(
    'Halo '+name+', berikut informasi tagihan internet IDNET2021:'+NL+
    idBaris+
    '• Periode: '+period+NL+
    '• Total: '+amount+NL+
    '• Status: '+status+NL+
    infoBaris+
    linkBaris
  );
  if(phone)window.open('https://wa.me/'+phone+'?text='+text,'_blank','noopener');
  else window.open('https://wa.me/?text='+text,'_blank','noopener');
}
function resetInvoice(){
  $('invoiceform').reset();
  $('invcode').value='';
  $('invdue').value=today;
  $('invpaydate').value=today;
  $('invperiod').value=monthNow;
  $('invstatus').value='LUNAS';
  $('invmethod').value='CASH';
  syncInvoiceStatusUI();
  lastShareUrl='';
  $('invoiceshareurl').value='';
  $('invoicesharestatus').textContent='Link akan siap dibagikan ke pelanggan.';
  $('invoicepreview').classList.add('hidden');
  $('invoiceimage').removeAttribute('src');
  if(invoiceBlob?.url)URL.revokeObjectURL(invoiceBlob.url);
  invoiceBlob=null;
}

/* TOMBOL MATA UNTUK SEMUA KOLOM PASSWORD */
document.querySelectorAll('input[type="password"]').forEach(input=>{
  const wrapper=document.createElement('div');
  wrapper.className='password-wrap';

  input.parentNode.insertBefore(wrapper,input);
  wrapper.appendChild(input);

  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.className='password-toggle';
  toggle.textContent='👁';
  toggle.setAttribute('aria-label','Tampilkan password');

  toggle.addEventListener('click',()=>{
    const tampil=input.type==='password';
    input.type=tampil?'text':'password';
    toggle.textContent=tampil?'🙈':'👁';
    toggle.setAttribute(
      'aria-label',
      tampil?'Sembunyikan password':'Tampilkan password'
    );
  });

  wrapper.appendChild(toggle);
});

initialize();
</script>
</body>
</html>`;

function safeInlineJson(obj){
  return JSON.stringify(obj)
    .replace(/\\/g,'\\\\')
    .replace(/</g,'\\u003c')
    .replace(/>/g,'\\u003e')
    .replace(/&/g,'\\u0026')
    .replace(/\u2028/g,'\\u2028')
    .replace(/\u2029/g,'\\u2029');
}

function renderSharePage(record){
  const safeName=String(record.name||'Pelanggan').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const payload=safeInlineJson({
    code:record.customer_code||'',
    name:record.name||'',
    address:record.address||'',
    phone:record.phone||'-',
    period:record.period||'',
    amount:Number(record.amount||0),
    status:record.status||'BELUM BAYAR',
    method:record.method||'CASH',
    payDate:record.pay_date||'',
    due:record.due_date||''
  });

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${FAVICON_HEAD_TAGS}
<meta property="og:title" content="Tagihan Internet IDNET2021 - ${safeName}">
<meta property="og:description" content="Lihat rincian tagihan internet IDNET2021 atas nama ${safeName}.">
<title>Tagihan IDNET2021 - ${safeName}</title>
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:#eef3f9;font-family:'Segoe UI',Roboto,Arial,sans-serif;display:flex;align-items:center;justify-content:center;padding:16px}
.box{width:100%;max-width:540px;background:#fff;border-radius:16px;padding:14px;box-shadow:0 8px 24px rgba(15,23,42,.1);border:1px solid #e2e8f0}
.title{font-size:15px;font-weight:800;color:#0f172a;margin-bottom:10px;text-align:center}
img{width:100%;height:auto;display:block;border-radius:10px;box-shadow:0 4px 12px rgba(15,23,42,.08)}
.btn{display:block;width:100%;margin-top:12px;padding:12px 14px;border:0;border-radius:10px;background:#2563eb;color:#fff;font-size:14px;font-weight:700;text-align:center;text-decoration:none;cursor:pointer}
.status{font-size:12.5px;color:#64748b;text-align:center;margin-top:8px}
</style>
</head>
<body>
<div class="box">
  <div class="title">Tagihan Internet IDNET2021</div>
  <img id="imgOut" alt="Tagihan IDNET2021">
  <a id="dlBtn" class="btn" download="Tagihan_IDNET2021.jpg">⬇ Simpan Gambar JPG</a>
  <div id="stText" class="status">Menyiapkan gambar tagihan...</div>
</div>
<script>
const INV_DATA=${payload};
const NAMA_BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const money=n=>'Rp'+Number(n||0).toLocaleString('id-ID');
function isValidYM(ym){
  const s=String(ym||'');
  if(s.length!==7||s[4]!=='-')return false;
  const y=Number(s.slice(0,4));
  const m=Number(s.slice(5,7));
  return Number.isInteger(y)&&y>=1900&&y<=2999&&Number.isInteger(m)&&m>=1&&m<=12;
}
function safeSlug(val){
  let out='';
  const s=String(val||'pelanggan');
  for(let i=0;i<s.length;i++){
    const ch=s[i];
    const ok=(ch>='a'&&ch<='z')||(ch>='A'&&ch<='Z')||(ch>='0'&&ch<='9')||ch==='_'||ch==='-';
    out+=ok?ch:'_';
  }
  return out;
}
function labelBulan(ym){
  if(!isValidYM(ym))return ym||'-';
  const y=Number(String(ym).slice(0,4));
  const m=Number(String(ym).slice(5,7));
  return (NAMA_BULAN[m-1]||m)+' '+y;
}
function formatTanggal(value){
  if(!value)return '-';
  const d=new Date(value+'T00:00:00');
  if(isNaN(d))return value;
  return d.getDate()+' '+NAMA_BULAN[d.getMonth()]+' '+d.getFullYear();
}
function roundedRect(ctx,x,y,w,h,r,fill,stroke){
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);
  ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
  if(fill){ctx.fillStyle=fill;ctx.fill();}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke();}
}
function canvasText(ctx,text,x,y,size,color,weight='normal',align='left'){
  ctx.font=weight+' '+size+'px Arial';
  ctx.fillStyle=color;
  ctx.textAlign=align;
  ctx.textBaseline='middle';
  ctx.fillText(String(text),x,y);
}
function drawClockIcon(ctx,cx,cy,r,color){
  ctx.save();
  ctx.strokeStyle=color;
  ctx.fillStyle=color;
  ctx.lineWidth=8;
  ctx.lineCap='round';
  ctx.beginPath();
  ctx.arc(cx,cy,r,0,Math.PI*2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx,cy-r*0.62);
  ctx.lineTo(cx,cy);
  ctx.lineTo(cx+r*0.48,cy);
  ctx.stroke();
  ctx.restore();
}
function loadLogo(){
  return new Promise(resolve=>{
    const img=new Image();
    img.crossOrigin='anonymous';
    img.onload=()=>resolve(img);
    img.onerror=()=>resolve(null);
    img.src='https://raw.githubusercontent.com/idnet2021/idnet2021-payment/refs/heads/main/file_0000000030a08207894fe9bb284b3744.png';
  });
}
(async function(){
  const data=INV_DATA;
  const isLunas=String(data.status||'').toUpperCase()==='LUNAS';
  const canvasH=isLunas?1750:1720;
  const canvas=document.createElement('canvas');
  canvas.width=1024;
  canvas.height=canvasH;
  const ctx=canvas.getContext('2d');

  const bg=ctx.createLinearGradient(0,0,0,canvasH);
  bg.addColorStop(0,'#ffffff');
  bg.addColorStop(1,'#eaf5ff');
  ctx.fillStyle=bg;
  ctx.fillRect(0,0,1024,canvasH);

  const head=ctx.createLinearGradient(0,0,1024,250);
  head.addColorStop(0,'#063875');
  head.addColorStop(.55,'#0757bd');
  head.addColorStop(1,'#0789ec');
  ctx.fillStyle=head;
  ctx.fillRect(0,0,1024,250);

  const logo=await loadLogo();
  if(logo){
    const maxW=520,maxH=150;
    const ratio=Math.min(maxW/logo.width,maxH/logo.height);
    ctx.drawImage(logo,40,40,logo.width*ratio,logo.height*ratio);
  }else{
    canvasText(ctx,'IDNET2021',55,105,65,'#ffffff','bold');
  }

  ctx.fillStyle='rgba(255,255,255,.8)';
  ctx.fillRect(605,45,3,135);
  canvasText(ctx,'Payment Billing',650,85,43,'#ffffff','bold');
  canvasText(ctx,'Tagihan Internet Anda',650,140,29,'#ffffff','normal');

  ctx.beginPath();
  ctx.moveTo(0,220);
  ctx.bezierCurveTo(260,265,620,195,1024,225);
  ctx.lineTo(1024,285);
  ctx.bezierCurveTo(620,250,260,310,0,275);
  ctx.closePath();
  ctx.fillStyle='#08b9f2';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0,265);
  ctx.bezierCurveTo(300,305,650,250,1024,270);
  ctx.lineTo(1024,300);
  ctx.bezierCurveTo(650,285,300,335,0,300);
  ctx.closePath();
  ctx.fillStyle='#d9f3ff';
  ctx.fill();

  roundedRect(ctx,32,330,960,445,28,'#ffffff','#9cc9ed');
  const blue=ctx.createLinearGradient(32,330,992,430);
  blue.addColorStop(0,'#0750b5');
  blue.addColorStop(1,'#0788ed');
  roundedRect(ctx,32,330,960,96,28,blue,null);
  ctx.fillStyle=blue;
  ctx.fillRect(32,396,960,30);
  canvasText(ctx,'●',95,378,44,'#ffffff','bold','center');
  canvasText(ctx,'Informasi Pelanggan',165,378,42,'#ffffff','bold');

  const rows=[
    ['ID Pelanggan',data.code||'-'],
    ['Nama',data.name],
    ['Alamat',data.address],
    ['No. Telp',data.phone||'-']
  ];
  const rowY=[475,552,632,718];
  rows.forEach((r,i)=>{
    if(i>0){
      ctx.beginPath();
      ctx.moveTo(65,rowY[i]-38);
      ctx.lineTo(965,rowY[i]-38);
      ctx.strokeStyle='#dce9f5';
      ctx.lineWidth=2;
      ctx.stroke();
    }
    canvasText(ctx,r[0],145,rowY[i],33,'#111827','normal');
    canvasText(ctx,':',375,rowY[i],33,'#111827','bold');
    if(i===0){
      canvasText(ctx,r[1],415,rowY[i],33,'#063875','bold');
    }else if(i===2){
      ctx.font='30px Arial';
      const words=String(r[1]).split(' ');
      let line='',lines=[];
      words.forEach(word=>{
        const test=line?line+' '+word:word;
        if(ctx.measureText(test).width>540&&line){lines.push(line);line=word;}
        else line=test;
      });
      if(line)lines.push(line);
      lines.slice(0,2).forEach((v,j)=>canvasText(ctx,v,415,rowY[i]-14+j*36,30,'#111827','normal'));
    }else{
      canvasText(ctx,r[1],415,rowY[i],33,'#111827','normal');
    }
  });

  const detTop=805;
  roundedRect(ctx,32,detTop,960,295,28,'#ffffff','#9cc9ed');
  const detail=ctx.createLinearGradient(32,detTop,992,detTop+95);
  detail.addColorStop(0,'#0750b5');
  detail.addColorStop(1,'#0788ed');
  roundedRect(ctx,32,detTop,960,88,26,detail,null);
  ctx.fillStyle=detail;
  ctx.fillRect(32,detTop+58,960,30);
  canvasText(ctx,'▤',95,detTop+44,48,'#ffffff','bold','center');
  canvasText(ctx,'Rincian Tagihan',165,detTop+44,42,'#ffffff','bold');

  canvasText(ctx,'Periode Tagihan',155,detTop+136,34,'#111827');
  canvasText(ctx,':',465,detTop+136,34,'#111827','bold');
  canvasText(ctx,labelBulan(data.period),510,detTop+136,34,'#111827','bold');

  canvasText(ctx,'Biaya Tagihan',155,detTop+202,35,'#111827');
  canvasText(ctx,':',465,detTop+202,35,'#111827','bold');
  canvasText(ctx,money(data.amount),960,detTop+202,37,'#111827','bold','right');

  const totalGrad=ctx.createLinearGradient(32,detTop+236,992,detTop+295);
  totalGrad.addColorStop(0,'#b9e0ff');
  totalGrad.addColorStop(1,'#d8edff');
  roundedRect(ctx,35,detTop+236,954,56,0,totalGrad,null);
  canvasText(ctx,'Total Tagihan',72,detTop+264,38,'#063875','bold');
  roundedRect(ctx,600,detTop+241,375,46,14,'#063875',null);
  canvasText(ctx,money(data.amount),955,detTop+264,37,'#ffffff','bold','right');

  const stBoxTop=1125;
  if(isLunas){
    const stPillGrad=ctx.createLinearGradient(70,stBoxTop+50,954,stBoxTop+160);
    stPillGrad.addColorStop(0,'#15803d');
    stPillGrad.addColorStop(1,'#22c55e');
    roundedRect(ctx,32,stBoxTop,960,235,26,'#e8f8ec','#16a34a');
    canvasText(ctx,'Status Pembayaran',512,stBoxTop+33,34,'#15803d','bold','center');
    roundedRect(ctx,72,stBoxTop+57,880,104,24,stPillGrad,null);
    canvasText(ctx,'LUNAS',512,stBoxTop+111,76,'#ffffff','bold','center');
    canvasText(ctx,'Tanggal Pembayaran : '+formatTanggal(data.payDate),512,stBoxTop+197,32,'#111827','bold','center');

    roundedRect(ctx,32,stBoxTop+250,960,145,24,'#fff1f2','#ef4444');
    canvasText(ctx,'Metode Pembayaran',512,stBoxTop+281,33,'#0f294a','bold','center');
    roundedRect(ctx,255,stBoxTop+307,514,68,24,'#063875',null);
    canvasText(ctx,String(data.method||'CASH').toUpperCase(),512,stBoxTop+342,42,'#ffffff','bold','center');
  }else{
    const stPillGrad=ctx.createLinearGradient(70,stBoxTop+40,954,stBoxTop+150);
    stPillGrad.addColorStop(0,'#b91c1c');
    stPillGrad.addColorStop(1,'#ef4444');
    roundedRect(ctx,32,stBoxTop,960,185,26,'#fff1f2','#ef4444');
    canvasText(ctx,'Status Pembayaran',512,stBoxTop+33,34,'#b91c1c','bold','center');
    roundedRect(ctx,72,stBoxTop+57,880,104,24,stPillGrad,null);
    canvasText(ctx,String(data.status||'BELUM BAYAR').toUpperCase(),512,stBoxTop+111,68,'#ffffff','bold','center');

    roundedRect(ctx,32,stBoxTop+205,960,175,25,'#ffe5e5','#ef4444');
    drawClockIcon(ctx,135,stBoxTop+293,48,'#dc2626');
    ctx.fillStyle='#dc2626';
    ctx.fillRect(235,stBoxTop+233,3,120);
    canvasText(ctx,'Tanggal Jatuh Tempo',285,stBoxTop+263,34,'#111827','bold');
    canvasText(ctx,formatTanggal(data.due),285,stBoxTop+323,46,'#b91c1c','bold');
  }

  const footTop=isLunas?1540:1525;
  const footH=canvasH-footTop;
  const foot=ctx.createLinearGradient(0,footTop-20,1024,canvasH);
  foot.addColorStop(0,'#063875');
  foot.addColorStop(.6,'#075fc7');
  foot.addColorStop(1,'#00a8e8');
  ctx.fillStyle=foot;
  ctx.fillRect(0,footTop,1024,footH);

  ctx.beginPath();
  ctx.moveTo(0,footTop);
  ctx.bezierCurveTo(250,footTop-45,650,footTop+45,1024,footTop-10);
  ctx.lineTo(1024,footTop+40);
  ctx.bezierCurveTo(650,footTop+85,250,footTop,0,footTop+48);
  ctx.closePath();
  ctx.fillStyle='#12c6f2';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0,footTop+38);
  ctx.bezierCurveTo(250,footTop-5,650,footTop+75,1024,footTop+28);
  ctx.lineTo(1024,footTop+65);
  ctx.bezierCurveTo(650,footTop+108,250,footTop+38,0,footTop+82);
  ctx.closePath();
  ctx.fillStyle='#d9f3ff';
  ctx.fill();

  canvasText(ctx,'Terima kasih telah menggunakan layanan',512,footTop+115,32,'#ffffff','bold','center');
  canvasText(ctx,'internet dari IDNet 2021',512,footTop+160,32,'#ffffff','bold','center');

  canvas.toBlob(blob=>{
    if(!blob){
      document.getElementById('stText').textContent='Gagal memuat gambar.';
      return;
    }
    const url=URL.createObjectURL(blob);
    document.getElementById('imgOut').src=url;
    const btn=document.getElementById('dlBtn');
    btn.href=url;
    btn.download='Tagihan_IDNET2021_'+safeSlug(data.name||'pelanggan')+'.jpg';
    document.getElementById('stText').textContent='Tekan dan tahan gambar untuk menyimpan atau klik tombol di atas.';
  },'image/jpeg',.95);
})();
</script>
</body>
</html>`;
}

function makeShareCode(){
  const bytes=crypto.getRandomValues(new Uint8Array(12));
  return b64(bytes).toLowerCase();
}
function generateCustomCustomerCode(){
  const len=Math.max(4,Math.min(16,Number(ID_RAND_LEN)||6));
  const bytes=crypto.getRandomValues(new Uint8Array(len));
  let suffix='';
  for(let i=0;i<len;i++){
    suffix+=ID_ALPHABET[bytes[i]%ID_ALPHABET.length];
  }
  return String(ID_PREFIX||'IDN-')+suffix;
}

function json(data,status=200,headers={}){
  return new Response(JSON.stringify(data),{
    status,
    headers:{'content-type':'application/json;charset=utf-8',...headers}
  });
}
function b64(bytes){
  let s='';
  for(const b of bytes)s+=String.fromCharCode(b);
  return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function unb64(s){
  s=s.replace(/-/g,'+').replace(/_/g,'/');
  return Uint8Array.from(atob(s),c=>c.charCodeAt(0));
}
async function hmac(value,secret){
  const key=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  return b64(new Uint8Array(await crypto.subtle.sign('HMAC',key,enc.encode(value))));
}
async function passwordHash(password,salt){
  const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({
    name:'PBKDF2',salt:unb64(salt),iterations:100000,hash:'SHA-256'
  },key,256);
  return b64(new Uint8Array(bits));
}
async function makePassword(password){
  const salt=b64(crypto.getRandomValues(new Uint8Array(16)));
  return salt+'.'+await passwordHash(password,salt);
}
async function verifyPassword(password,stored){
  const parts=String(stored||'').split('.');
  if(parts.length!==2)return false;
  return (await passwordHash(password,parts[0]))===parts[1];
}
function getCookie(req){
  const all=req.headers.get('Cookie')||'';
  const item=all.split(';').map(x=>x.trim()).find(x=>x.startsWith('idnet_session='));
  return item?item.slice('idnet_session='.length):'';
}
function getSecret(env){return env?.AUTH_SECRET||FALLBACK_SECRET;}
async function createToken(username,role,secret){
  const payload=b64(enc.encode(JSON.stringify({
    username,role:role||'admin',exp:Date.now()+7*24*60*60*1000
  })));
  return payload+'.'+await hmac(payload,secret);
}
async function getSession(req,secret){
  try{
    const token=getCookie(req);
    if(!token||!secret)return null;
    const parts=token.split('.');
    if(parts.length!==2)return null;
    if(await hmac(parts[0],secret)!==parts[1])return null;
    const data=JSON.parse(dec.decode(unb64(parts[0])));
    if(!data.username||data.exp<=Date.now())return null;
    return {username:String(data.username),role:data.role==='viewer'?'viewer':'admin'};
  }catch(e){return null;}
}
function monthRange(startYM,endYM){
  if(!startYM||!endYM||startYM>endYM)return endYM?[endYM]:[];
  const [sy,sm]=startYM.split('-').map(Number);
  const [ey,em]=endYM.split('-').map(Number);
  let y=sy,m=sm,guard=0;
  const out=[];
  while((y<ey||(y===ey&&m<=em))&&guard<60){
    out.push(y+'-'+String(m).padStart(2,'0'));
    m++;
    if(m>12){m=1;y++;}
    guard++;
  }
  return out;
}
function normalizeCustomerCode(raw){
  return String(raw||'').trim().replace(/\s+/g,'').toUpperCase();
}
async function isDuplicateCustomerCode(db,code,excludeId=0){
  const norm=normalizeCustomerCode(code);
  if(!norm)return false;
  const rows=(await db.prepare('SELECT id,customer_code FROM customers').all()).results||[];
  return rows.some(r=>{
    const rid=Number(r.id||0);
    if(excludeId&&rid===Number(excludeId))return false;
    const existing=normalizeCustomerCode(r.customer_code||('IDN-'+String(rid).padStart(3,'0')));
    return existing===norm;
  });
}

async function ensureSchema(db){
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS admins (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL)'),
    db.prepare("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'viewer')"),
    db.prepare("CREATE TABLE IF NOT EXISTS customers (id INTEGER PRIMARY KEY AUTOINCREMENT, customer_code TEXT, name TEXT NOT NULL, phone TEXT, address TEXT, package_id INTEGER, package_name TEXT, monthly_fee INTEGER NOT NULL DEFAULT 0, start_month TEXT, status TEXT NOT NULL DEFAULT 'active')"),
    db.prepare('CREATE TABLE IF NOT EXISTS packages (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, speed TEXT, monthly_fee INTEGER NOT NULL DEFAULT 0, description TEXT)'),
    db.prepare("CREATE TABLE IF NOT EXISTS payments (id INTEGER PRIMARY KEY AUTOINCREMENT, customer_id INTEGER NOT NULL, amount INTEGER NOT NULL, payment_date TEXT NOT NULL, billing_month TEXT, status TEXT NOT NULL DEFAULT 'paid', method TEXT NOT NULL DEFAULT 'Cash', notes TEXT)"),
    db.prepare('CREATE TABLE IF NOT EXISTS expenses (id INTEGER PRIMARY KEY AUTOINCREMENT, amount INTEGER NOT NULL, expense_date TEXT NOT NULL, notes TEXT)'),
    db.prepare('CREATE TABLE IF NOT EXISTS invoice_shares (code TEXT PRIMARY KEY, customer_code TEXT, name TEXT NOT NULL, address TEXT NOT NULL, phone TEXT, period TEXT NOT NULL, amount INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL, method TEXT, pay_date TEXT, due_date TEXT, created_at TEXT NOT NULL)')
  ]);
  const custCols=(await db.prepare('PRAGMA table_info(customers)').all()).results||[];
  if(!custCols.some(c=>c.name==='customer_code'))await db.prepare('ALTER TABLE customers ADD COLUMN customer_code TEXT').run();
  if(!custCols.some(c=>c.name==='package_id'))await db.prepare('ALTER TABLE customers ADD COLUMN package_id INTEGER').run();
  if(!custCols.some(c=>c.name==='start_month'))await db.prepare('ALTER TABLE customers ADD COLUMN start_month TEXT').run();
  const shareCols=(await db.prepare('PRAGMA table_info(invoice_shares)').all()).results||[];
  if(!shareCols.some(c=>c.name==='customer_code'))await db.prepare('ALTER TABLE invoice_shares ADD COLUMN customer_code TEXT').run();
  const pkgCols=(await db.prepare('PRAGMA table_info(packages)').all()).results||[];
  if(!pkgCols.some(c=>c.name==='speed'))await db.prepare('ALTER TABLE packages ADD COLUMN speed TEXT').run();
  const payCols=(await db.prepare('PRAGMA table_info(payments)').all()).results||[];
  if(!payCols.some(c=>c.name==='billing_month'))await db.prepare('ALTER TABLE payments ADD COLUMN billing_month TEXT').run();
  if(!payCols.some(c=>c.name==='status'))await db.prepare("ALTER TABLE payments ADD COLUMN status TEXT NOT NULL DEFAULT 'paid'").run();
  if(!payCols.some(c=>c.name==='method'))await db.prepare("ALTER TABLE payments ADD COLUMN method TEXT NOT NULL DEFAULT 'Cash'").run();
}

async function resolvePackageRef(db,rawPkgId,rawPkgName){
  const pkgNameClean=String(rawPkgName||'').trim();
  const pkgIdNum=Number(rawPkgId||0);
  if(pkgIdNum>0){
    const byId=await db.prepare('SELECT id,name FROM packages WHERE id=?').bind(pkgIdNum).first();
    if(byId)return {package_id:Number(byId.id),package_name:String(byId.name)};
  }
  if(pkgNameClean){
    const byName=await db.prepare('SELECT id,name FROM packages WHERE LOWER(TRIM(name))=LOWER(TRIM(?))').bind(pkgNameClean).first();
    if(byName)return {package_id:Number(byName.id),package_name:String(byName.name)};
  }
  return {package_id:null,package_name:pkgNameClean};
}

async function apiHandler(req,env,url){
  const path=url.pathname.replace(/^\/api/,'');
  const method=req.method;
  const db=env.IDNET_DB||env.DB;
  const authSecret=getSecret(env);
  if(!db)return json({error:'Binding database D1 (IDNET_DB / DB) tidak ditemukan.'},500);
  await ensureSchema(db);

  if(path==='/status'&&method==='GET'){
    const row=await db.prepare('SELECT COUNT(*) AS total FROM admins').first();
    return json({admin_exists:Number(row.total)>0});
  }

  if(path==='/setup'&&method==='POST'){
    const b=await req.json();
    if(!env.SETUP_KEY)return json({error:'SETUP_KEY belum diatur di Worker Settings.'},500);
    if(b.setup_key!==env.SETUP_KEY)return json({error:'SETUP KEY salah.'},403);
    if(!b.username||!b.password||b.password.length<8)return json({error:'Username wajib dan password minimal 8 karakter.'},400);
    const row=await db.prepare('SELECT COUNT(*) AS total FROM admins').first();
    if(Number(row.total)>0)return json({error:'Admin sudah dibuat. Silakan login.'},409);
    const hashed=await makePassword(b.password);
    await db.prepare('INSERT INTO admins(username,password_hash) VALUES(?,?)').bind(b.username.trim(),hashed).run();
    return json({ok:true});
  }

  if(path==='/login'&&method==='POST'){
    const b=await req.json();
    const uname=String(b.username||'').trim();
    const pass=b.password||'';
    const admin=await db.prepare('SELECT id,username,password_hash FROM admins WHERE username=?').bind(uname).first();
    if(admin&&(await verifyPassword(pass,admin.password_hash))){
      const token=await createToken(admin.username,'admin',authSecret);
      return json({ok:true,username:admin.username,role:'admin'},200,{
        'set-cookie':'idnet_session='+token+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=604800'
      });
    }
    const viewer=await db.prepare('SELECT id,username,password_hash,role FROM users WHERE username=?').bind(uname).first();
    if(viewer&&(await verifyPassword(pass,viewer.password_hash))){
      const role=viewer.role==='admin'?'admin':'viewer';
      const token=await createToken(viewer.username,role,authSecret);
      return json({ok:true,username:viewer.username,role},200,{
        'set-cookie':'idnet_session='+token+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=604800'
      });
    }
    return json({error:'Username atau password salah.'},401);
  }

  if(path==='/logout'&&method==='POST'){
    return json({ok:true},200,{
      'set-cookie':'idnet_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0'
    });
  }

  const session=await getSession(req,authSecret);
  if(path==='/me'&&method==='GET'){
    return session?json({ok:true,username:session.username,role:session.role}):json({error:'Login diperlukan.'},401);
  }
  if(!session)return json({error:'Silakan login kembali.'},401);

  if(path==='/users'&&method==='GET'){
    if(session.role!=='admin')return json({error:'Hanya admin yang dapat melihat daftar user.'},403);
    const list=await db.prepare('SELECT id,username,role FROM users ORDER BY id DESC').all();
    return json({users:list.results||[]});
  }

  if(path==='/users'&&method==='POST'){
    if(session.role!=='admin')return json({error:'Hanya admin yang dapat menambah user.'},403);
    const b=await req.json();
    const uname=String(b.username||'').trim();
    const pass=String(b.password||'');
    if(!uname||pass.length<8)return json({error:'Username wajib dan password minimal 8 karakter.'},400);
    const existsAdmin=await db.prepare('SELECT id FROM admins WHERE username=?').bind(uname).first();
    if(existsAdmin)return json({error:'Username sudah dipakai akun Admin.'},409);
    const hashed=await makePassword(pass);
    await db.prepare("INSERT OR REPLACE INTO users(username,password_hash,role) VALUES(?,?,'viewer')").bind(uname,hashed).run();
    return json({ok:true,username:uname,role:'viewer'});
  }

  if(path==='/users'&&method==='DELETE'){
    if(session.role!=='admin')return json({error:'Hanya admin yang dapat menghapus user.'},403);
    const id=Number(url.searchParams.get('id'));
    if(!id)return json({error:'ID user tidak valid.'},400);
    await db.prepare('DELETE FROM users WHERE id=?').bind(id).run();
    return json({ok:true});
  }

  if(path==='/invoice-shares'&&method==='POST'){
    if(session.role!=='admin')return json({error:'Akses ditolak: hanya admin.'},403);
    const b=await req.json();
    const name=String(b.name||'').trim();
    const address=String(b.address||'').trim();
    const period=String(b.period||'').trim();
    const amount=Number(b.amount||0);
    if(!name||!address||!period||amount<=0)return json({error:'Data tagihan tidak lengkap.'},400);
    const code=makeShareCode();
    await db.prepare('INSERT INTO invoice_shares(code,customer_code,name,address,phone,period,amount,status,method,pay_date,due_date,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)')
      .bind(
        code,
        String(b.customer_code||'').trim(),
        name,
        address,
        String(b.phone||'-').trim()||'-',
        period,
        amount,
        String(b.status||'BELUM BAYAR').trim()||'BELUM BAYAR',
        String(b.method||'').trim(),
        String(b.pay_date||'').trim(),
        String(b.due_date||'').trim(),
        new Date().toISOString()
      ).run();
    const shareUrl=url.origin+'/i/'+code;
    return json({ok:true,code,share_url:shareUrl});
  }

  if(path==='/data'&&method==='GET'){
    const isAdminUser=session.role==='admin';
    const [c,p,pay,exp]=await Promise.all([
      db.prepare('SELECT * FROM customers ORDER BY name').all(),
      db.prepare('SELECT * FROM packages ORDER BY monthly_fee').all(),
      db.prepare('SELECT payments.*,customers.name AS customer_name FROM payments LEFT JOIN customers ON customers.id=payments.customer_id ORDER BY payments.id DESC LIMIT 200').all(),
      isAdminUser?db.prepare('SELECT * FROM expenses ORDER BY id DESC LIMIT 200').all():Promise.resolve({results:[]})
    ]);
    return json({
      customers:c.results,
      packages:p.results,
      payments:pay.results,
      expenses:isAdminUser?exp.results:[]
    });
  }

  if(path==='/customers'&&(method==='POST'||method==='PUT')){
    if(session.role!=='admin')return json({error:'Akses ditolak: hanya admin.'},403);
    const b=await req.json();
    if(!String(b.name||'').trim())return json({error:'Nama pelanggan wajib diisi.'},400);
    const rawStart=String(b.start_month||'').slice(0,7);
    const startMonth=/^\d{4}-\d{2}$/.test(rawStart)?rawStart:new Date().toISOString().slice(0,7);
    const pkgRef=await resolvePackageRef(db,b.package_id,b.package_name);
    let custCode=normalizeCustomerCode(b.customer_code||'');
    if(method==='PUT'){
      const id=Number(b.id);
      if(!id)return json({error:'ID pelanggan tidak valid.'},400);
      if(!custCode){
        custCode=generateCustomCustomerCode();
        while(await isDuplicateCustomerCode(db,custCode,id)){
          custCode=generateCustomCustomerCode();
        }
      }
      if(await isDuplicateCustomerCode(db,custCode,id)){
        return json({error:`ID pelanggan "${custCode}" sudah digunakan oleh pelanggan lain.`},409);
      }
      await db.prepare('UPDATE customers SET customer_code=?,name=?,phone=?,address=?,package_id=?,package_name=?,monthly_fee=?,start_month=?,status=? WHERE id=?')
        .bind(custCode,b.name.trim(),b.phone||'',b.address||'',pkgRef.package_id,pkgRef.package_name,Number(b.monthly_fee||0),startMonth,b.status||'active',id).run();
    }else{
      if(custCode&&(await isDuplicateCustomerCode(db,custCode,0))){
        return json({error:`ID pelanggan "${custCode}" sudah digunakan oleh pelanggan lain.`},409);
      }
      if(!custCode){
        custCode=generateCustomCustomerCode();
        while(await isDuplicateCustomerCode(db,custCode,0)){
          custCode=generateCustomCustomerCode();
        }
      }
      await db.prepare('INSERT INTO customers(customer_code,name,phone,address,package_id,package_name,monthly_fee,start_month,status) VALUES(?,?,?,?,?,?,?,?,?)')
        .bind(custCode,b.name.trim(),b.phone||'',b.address||'',pkgRef.package_id,pkgRef.package_name,Number(b.monthly_fee||0),startMonth,b.status||'active').run();
    }
    return json({ok:true});
  }

  if(path==='/customers'&&method==='DELETE'){
    if(session.role!=='admin')return json({error:'Akses ditolak: hanya admin.'},403);
    const id=Number(url.searchParams.get('id'));
    if(!id)return json({error:'ID pelanggan tidak valid.'},400);
    const used=await db.prepare('SELECT COUNT(*) AS total FROM payments WHERE customer_id=?').bind(id).first();
    if(Number(used.total)>0)return json({error:'Pelanggan memiliki riwayat pembayaran. Ubah status menjadi Nonaktif saja.'},409);
    await db.prepare('DELETE FROM customers WHERE id=?').bind(id).run();
    return json({ok:true});
  }

  if(path==='/packages'&&(method==='POST'||method==='PUT')){
    if(session.role!=='admin')return json({error:'Akses ditolak: hanya admin.'},403);
    const b=await req.json();
    const newName=String(b.name||'').trim();
    if(!newName)return json({error:'Nama paket wajib.'},400);
    if(method==='PUT'){
      const id=Number(b.id);
      if(!id)return json({error:'ID paket tidak valid.'},400);
      const oldPkg=await db.prepare('SELECT id,name FROM packages WHERE id=?').bind(id).first();
      await db.prepare('UPDATE packages SET name=?,speed=?,monthly_fee=?,description=? WHERE id=?')
        .bind(newName,b.speed||'',Number(b.monthly_fee||0),b.description||'',id).run();
      if(oldPkg){
        await db.prepare('UPDATE customers SET package_id=?,package_name=? WHERE package_id=? OR LOWER(TRIM(package_name))=LOWER(TRIM(?)) OR LOWER(TRIM(package_name))=LOWER(TRIM(?))')
          .bind(id,newName,id,oldPkg.name,newName).run();
      }else{
        await db.prepare('UPDATE customers SET package_id=?,package_name=? WHERE package_id=? OR LOWER(TRIM(package_name))=LOWER(TRIM(?))')
          .bind(id,newName,id,newName).run();
      }
    }else{
      const ins=await db.prepare('INSERT INTO packages(name,speed,monthly_fee,description) VALUES(?,?,?,?)')
        .bind(newName,b.speed||'',Number(b.monthly_fee||0),b.description||'').run();
      const createdId=Number(ins?.meta?.last_row_id||0);
      if(createdId>0){
        await db.prepare('UPDATE customers SET package_id=?,package_name=? WHERE (package_id IS NULL OR package_id=0) AND LOWER(TRIM(package_name))=LOWER(TRIM(?))')
          .bind(createdId,newName,newName).run();
      }
    }
    return json({ok:true});
  }

  if(path==='/packages'&&method==='DELETE'){
    if(session.role!=='admin')return json({error:'Akses ditolak: hanya admin.'},403);
    const id=Number(url.searchParams.get('id'));
    if(!id)return json({error:'ID paket tidak valid.'},400);
    const pkg=await db.prepare('SELECT name FROM packages WHERE id=?').bind(id).first();
    if(pkg){
      const used=await db.prepare('SELECT COUNT(*) AS total FROM customers WHERE package_id=? OR LOWER(TRIM(package_name))=LOWER(TRIM(?))').bind(id,pkg.name).first();
      if(Number(used.total)>0)return json({error:'Paket masih digunakan oleh pelanggan.'},409);
    }
    await db.prepare('DELETE FROM packages WHERE id=?').bind(id).run();
    return json({ok:true});
  }

  if(path==='/payments'&&method==='POST'){
    if(session.role!=='admin')return json({error:'Akses ditolak: hanya admin.'},403);
    const b=await req.json();
    if(!b.customer_id||!b.payment_date||Number(b.amount)<=0)return json({error:'Data pembayaran belum lengkap.'},400);
    const st=b.status==='unpaid'?'unpaid':'paid';
    const mt=String(b.method||'Cash').trim()||'Cash';
    const rawMonth=String(b.billing_month||b.payment_date||'').slice(0,7);
    const billingMonth=/^\d{4}-\d{2}$/.test(rawMonth)?rawMonth:String(b.payment_date).slice(0,7);
    await db.prepare('INSERT INTO payments(customer_id,amount,payment_date,billing_month,status,method,notes) VALUES(?,?,?,?,?,?,?)')
      .bind(Number(b.customer_id),Number(b.amount),b.payment_date,billingMonth,st,mt,b.notes||'').run();
    return json({ok:true});
  }

  if(path==='/payments'&&method==='DELETE'){
    if(session.role!=='admin')return json({error:'Akses ditolak: hanya admin.'},403);
    const id=Number(url.searchParams.get('id'));
    if(!id)return json({error:'ID pembayaran tidak valid.'},400);
    await db.prepare('DELETE FROM payments WHERE id=?').bind(id).run();
    return json({ok:true});
  }

  if(path==='/expenses'&&method==='POST'){
    if(session.role!=='admin')return json({error:'Akses ditolak: hanya admin.'},403);
    const b=await req.json();
    if(!b.expense_date||Number(b.amount)<=0)return json({error:'Data pengeluaran belum lengkap.'},400);
    await db.prepare('INSERT INTO expenses(amount,expense_date,notes) VALUES(?,?,?)')
      .bind(Number(b.amount),b.expense_date,String(b.notes||'').trim()).run();
    return json({ok:true});
  }

  if(path==='/expenses'&&method==='DELETE'){
    if(session.role!=='admin')return json({error:'Akses ditolak: hanya admin.'},403);
    const id=Number(url.searchParams.get('id'));
    if(!id)return json({error:'ID pengeluaran tidak valid.'},400);
    await db.prepare('DELETE FROM expenses WHERE id=?').bind(id).run();
    return json({ok:true});
  }

  if(path==='/arrears'&&method==='GET'){
    const rawTarget=url.searchParams.get('month')||new Date().toISOString().slice(0,7);
    const targetMonth=/^\d{4}-\d{2}$/.test(rawTarget)?rawTarget:new Date().toISOString().slice(0,7);
    const [custRes,payRes]=await Promise.all([
      db.prepare("SELECT * FROM customers WHERE status='active' ORDER BY name").all(),
      db.prepare('SELECT customer_id,payment_date,billing_month,status FROM payments').all()
    ]);

    const paidByCust=new Map();
    const minMonthByCust=new Map();

    for(const p of (payRes.results||[])){
      const m=/^\d{4}-\d{2}$/.test(p.billing_month||'')?p.billing_month:String(p.payment_date||'').slice(0,7);
      if(!/^\d{4}-\d{2}$/.test(m))continue;
      const cid=Number(p.customer_id);

      if(!minMonthByCust.has(cid)||m<minMonthByCust.get(cid)){
        minMonthByCust.set(cid,m);
      }

      if((p.status||'paid')!=='unpaid'){
        if(!paidByCust.has(cid))paidByCust.set(cid,new Set());
        paidByCust.get(cid).add(m);
      }
    }

    const items=[];
    let totalArrears=0;

    for(const c of (custRes.results||[])){
      const cid=Number(c.id);
      const explicitStart=/^\d{4}-\d{2}$/.test(c.start_month||'')?c.start_month:'';
      const startMonth=explicitStart||minMonthByCust.get(cid)||targetMonth;
      const months=monthRange(startMonth,targetMonth);
      const paidSet=paidByCust.get(cid)||new Set();

      const unpaidMonths=months.filter(m=>!paidSet.has(m));

      if(unpaidMonths.length>0){
        const totalDue=unpaidMonths.length*Number(c.monthly_fee||0);
        totalArrears+=totalDue;
        items.push({
          ...c,
          unpaid_months:unpaidMonths,
          months_count:unpaidMonths.length,
          total_due:totalDue
        });
      }
    }

    return json({items,total_arrears:totalArrears});
  }

  if(path==='/report'&&method==='GET'){
    const isAdminUser=session.role==='admin';
    const rawMonth=url.searchParams.get('month')||new Date().toISOString().slice(0,7);
    const month=/^\d{4}-\d{2}$/.test(rawMonth)?rawMonth:new Date().toISOString().slice(0,7);
    const [d,expRes]=await Promise.all([
      db.prepare("SELECT payments.*,customers.name AS customer_name FROM payments LEFT JOIN customers ON customers.id=payments.customer_id WHERE COALESCE(NULLIF(payments.billing_month,''),substr(payments.payment_date,1,7))=? AND COALESCE(payments.status,'paid')!='unpaid' ORDER BY payments.payment_date DESC").bind(month).all(),
      isAdminUser?db.prepare('SELECT * FROM expenses WHERE substr(expense_date,1,7)=? ORDER BY expense_date DESC, id DESC').bind(month).all():Promise.resolve({results:[]})
    ]);
    const total=d.results.reduce((sum,p)=>sum+Number(p.amount),0);
    const expenseTotal=isAdminUser?(expRes.results||[]).reduce((sum,x)=>sum+Number(x.amount),0):0;
    return json({
      items:d.results,
      expenses:isAdminUser?(expRes.results||[]):[],
      total:isAdminUser?total:0,
      expense_total:expenseTotal,
      net_total:isAdminUser?(total-expenseTotal):0,
      count:d.results.length
    });
  }

  return json({error:'Alamat API tidak ditemukan.'},404);
}

async function handlePublicAsset(request,url){
  if(request.method!=='GET'&&request.method!=='HEAD')return null;

  if(url.pathname==='/site.webmanifest'||url.pathname==='/manifest.json'){
    return new Response(JSON.stringify(WEB_MANIFEST,null,2),{
      headers:{
        'content-type':'application/manifest+json; charset=utf-8',
        'cache-control':'public, max-age=86400',
        'x-content-type-options':'nosniff'
      }
    });
  }

  if(ICON_ASSET_PATHS.has(url.pathname)){
    const upstream=await fetch(`${GITHUB_ASSET_BASE}${url.pathname}`);
    if(!upstream.ok){
      return new Response('Favicon tidak ditemukan.',{status:404});
    }
    const headers=new Headers();
    if(url.pathname.endsWith('.ico')){
      headers.set('content-type','image/x-icon');
    }else if(url.pathname.endsWith('.png')){
      headers.set('content-type','image/png');
    }else if(upstream.headers.get('content-type')){
      headers.set('content-type',upstream.headers.get('content-type'));
    }
    headers.set('cache-control','public, max-age=86400');
    headers.set('x-content-type-options':'nosniff');
    return new Response(request.method==='HEAD'?null:upstream.body,{
      status:200,
      headers
    });
  }

  return null;
}

export default {
  async fetch(request,env,ctx){
    const url=new URL(request.url);
    const assetRes=await handlePublicAsset(request,url);
    if(assetRes)return assetRes;

    if(url.pathname.startsWith('/api/')){
      try{return await apiHandler(request,env,url);}
      catch(e){return json({error:String(e?.message||e)},500);}
    }
    if(request.method==='GET'&&url.pathname.startsWith('/i/')){
      const code=url.pathname.slice(3).trim();
      const db=env.IDNET_DB||env.DB;
      if(!db||!code)return new Response('Link tidak ditemukan.',{status:404,headers:{'content-type':'text/plain; charset=UTF-8'}});
      await ensureSchema(db);
      const row=await db.prepare('SELECT * FROM invoice_shares WHERE code=?').bind(code).first();
      if(!row)return new Response('Link tagihan tidak ditemukan atau sudah kedaluwarsa.',{status:404,headers:{'content-type':'text/plain; charset=UTF-8'}});
      return new Response(renderSharePage(row),{
        headers:{
          'content-type':'text/html; charset=UTF-8',
          'x-content-type-options':'nosniff',
          'referrer-policy':'same-origin'
        }
      });
    }
    return new Response(html,{
      headers:{
        'content-type':'text/html; charset=UTF-8',
        'x-content-type-options':'nosniff',
        'referrer-policy':'same-origin',
        'content-security-policy':"default-src 'self'; img-src 'self' https://raw.githubusercontent.com data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'"
      }
    });
  }
};
