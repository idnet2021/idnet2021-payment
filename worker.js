const enc = new TextEncoder();
const dec = new TextDecoder();
const FALLBACK_SECRET = 'idnet2021-fallback-secret-sementara';

const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>IDNET2021 Rekapan</title>
<style>
*{box-sizing:border-box}
:root{--bg:#eef3f9;--surface:#ffffff;--ink:#0f172a;--muted:#64748b;--teal:#0d9488}
body{margin:0;background:var(--bg);color:var(--ink);font-family:'Segoe UI',Roboto,Arial,sans-serif;padding-bottom:52px}
.topbar{background:linear-gradient(125deg,#051c3b 0%,#093b73 55%,#0c588d 100%);color:#fff;padding:12px 16px 14px}
.topbar-inner{max-width:960px;margin:0 auto}
.brand-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.brand-link{display:flex;align-items:center;gap:8px;text-decoration:none;color:#fff}
.brand-logo{height:54px;width:auto;max-width:220px;object-fit:contain;display:block}
.isp-pill{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:rgba(13,148,136,.28);border:1.5px solid #2dd4bf;color:#f0fdfa;font-weight:700;font-size:12px;white-space:nowrap}
.greet-row{margin-top:10px;display:flex;align-items:center;justify-content:space-between;gap:10px}
.greet-row h1{margin:0;font-size:19px;font-weight:500}
.menu-btn{width:auto;margin:0;padding:4px 8px;background:transparent;color:#fff;border:0;font-size:21px;cursor:pointer}
main{max-width:960px;margin:0 auto;padding:12px 14px}
.panel,.card{background:var(--surface);padding:14px;border-radius:14px;margin:10px 0;box-shadow:0 3px 12px rgba(15,23,42,.06);border:1px solid #e6edf5}
input,select,button{width:100%;padding:11px 12px;margin:5px 0;border-radius:10px;border:1px solid #cbd5e1;font-size:14px;background:#fff;color:var(--ink)}
button{background:var(--teal);color:#fff;border:0;font-weight:700;cursor:pointer}
button.small{width:auto;padding:6px 10px;font-size:12px;margin:2px 4px 2px 0;border-radius:8px}
.secondary{background:#475569}
.danger{background:#dc2626}
.hidden{display:none!important}
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 12px}
.tab-btn{width:auto;margin:0;padding:8px 13px;border-radius:12px;background:#dce6f3;color:#1e293b;font-size:13px;font-weight:700}
.tab-btn.active{background:linear-gradient(135deg,#0d9488,#0f766e);color:#fff}
.kpi-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.kpi-card{border-radius:16px;padding:13px 14px;color:#fff;min-height:94px;display:flex;flex-direction:column;justify-content:center}
.kpi-1{background:linear-gradient(135deg,#063875,#14b8a6)}
.kpi-2{background:linear-gradient(135deg,#065460,#22c55e)}
.kpi-3{background:linear-gradient(135deg,#0d9488,#f97316)}
.kpi-4{background:linear-gradient(135deg,#063875,#22c55e)}
.kpi-label{display:block;font-size:12px;font-weight:600;line-height:1.25}
.kpi-val{margin:4px 0 0;font-size:20px;font-weight:800;line-height:1.2;word-break:break-word}
.kpi-sub{margin-top:4px;font-size:11px;line-height:1.3}
.section-box{background:#fff;border-radius:16px;margin:12px 0;overflow:hidden;border:1px solid #e2ebf5}
.section-head{background:#d7e5f7;color:#0f294a;padding:11px 14px;font-size:15px;font-weight:800}
.section-body{padding:6px 14px 12px}
.due-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 0;border-bottom:1px solid #e2e8f0;flex-wrap:wrap}
.due-name{font-size:15px;font-weight:800}
.due-pkg{font-size:12.5px;color:#64748b}
.due-actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.pill-status{padding:4px 10px;border-radius:999px;font-size:11.5px;font-weight:800;color:#fff}
.pill-belum{background:#ef4444}
.pill-tunggakan{background:#f59e0b}
.warn-link{background:transparent;color:#0f172a;border:0;width:auto;margin:0;padding:4px 6px;font-size:12px;font-weight:700;cursor:pointer}
.doc-btn{width:30px;height:30px;margin:0;padding:0;border-radius:7px;background:#2563eb;color:#fff;font-size:14px}
.quick-stack{display:flex;flex-direction:column;gap:9px;padding-top:6px}
.quick-btn{margin:0;padding:12px 14px;border-radius:11px;color:#fff;font-size:14.5px;font-weight:700;text-align:left}
.q-blue{background:#2563eb}.q-green{background:#16a34a}.q-amber{background:#d97706}.q-purple{background:#7c3aed}
table{width:100%;border-collapse:collapse}
td,th{padding:8px 6px;border-bottom:1px solid #e2e8f0;text-align:left;vertical-align:top;font-size:13px}
.wrap{overflow:auto}.grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
small{color:var(--muted)}.badge-ok{color:#15803d;font-weight:700}.badge-due{color:#dc2626;font-weight:700}
.site-footer{position:fixed;left:0;right:0;bottom:0;background:#e5ecf5;border-top:1px solid #cbd5e1;padding:8px 14px;z-index:20}
.footer-inner{max-width:960px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#475569}
.online-dot{color:#16a34a;font-weight:700}
.modal-bg{position:fixed;inset:0;background:rgba(15,23,42,.65);display:flex;align-items:center;justify-content:center;padding:16px;z-index:50}
.modal-box{background:#fff;border-radius:16px;max-width:440px;width:100%;padding:16px;text-align:center;box-shadow:0 10px 25px rgba(0,0,0,.2);max-height:92vh;overflow:auto}
.modal-box img{max-width:100%;border-radius:10px;border:1px solid #cbd5e1;margin:10px 0}
.modal-btns{display:flex;gap:8px;flex-wrap:wrap}
.modal-btns button{flex:1 1 45%;margin:0}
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
      <button type="button" class="menu-btn" onclick="toggleNav()" aria-label="Menu">☰</button>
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
    <h3>Login Administrator</h3>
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
      <button type="button" class="tab-btn" data-tab="expenses" onclick="page('expenses')">⊖ Pengeluaran</button>
      <button type="button" class="tab-btn" data-tab="arrears" onclick="page('arrears')">⚠ Tunggakan</button>
      <button type="button" class="tab-btn" data-tab="reports" onclick="page('reports')">📊 Laporan</button>
      <button type="button" class="tab-btn" onclick="logout()">↪ Keluar</button>
    </nav>

    <div class="kpi-grid">
      <div class="kpi-card kpi-1"><span class="kpi-label">Pelanggan Aktif</span><div id="totalcust" class="kpi-val">0</div></div>
      <div class="kpi-card kpi-2"><span class="kpi-label">Sudah Bayar (Bulan Ini)</span><div id="paidcount" class="kpi-val">0</div></div>
      <div class="kpi-card kpi-3"><span class="kpi-label">Belum Bayar (Bulan Ini)</span><div id="duecount" class="kpi-val">0</div></div>
      <div class="kpi-card kpi-4"><span class="kpi-label">Pemasukan (Bulan Ini)</span><div id="revenue" class="kpi-val">Rp0</div><div id="revsub" class="kpi-sub">Terpakai: Rp0 • Sisa: Rp0</div></div>
    </div>

    <section id="dashboard" class="section-box">
      <div class="section-head">📊 Dashboard Tunggakan Bulan Ini</div>
      <div id="dashdue" class="section-body"></div>
    </section>

    <section class="section-box no-print">
      <div class="section-head">⚡ Aksi Cepat</div>
      <div class="section-body quick-stack">
        <button type="button" class="quick-btn q-blue" onclick="page('customers')">⊕ Tambah Pelanggan</button>
        <button type="button" class="quick-btn q-green" onclick="page('payments')">💳 Input Pembayaran</button>
        <button type="button" class="quick-btn q-amber" onclick="page('reports')">📄 Lihat Laporan</button>
        <button type="button" class="quick-btn q-purple" onclick="page('packages')">⚙ Pengaturan Sistem</button>
      </div>
    </section>

    <section id="customers" class="panel hidden">
      <h3>Data Pelanggan</h3>
      <form id="customerform">
        <input type="hidden" id="cid"><input id="cname" placeholder="Nama pelanggan" required>
        <input id="cphone" placeholder="Nomor WhatsApp"><input id="caddress" placeholder="Alamat">
        <select id="cpackage"></select><input id="cfee" type="number" placeholder="Biaya bulanan" required>
        <select id="cstatus"><option value="active">Aktif</option><option value="inactive">Nonaktif</option></select>
        <button id="csavebtn">Simpan pelanggan</button><button type="button" class="secondary" onclick="resetCustomer()">Batal</button>
      </form>
      <input id="csearch" placeholder="Cari nama, paket, atau alamat..." oninput="renderCustomers()">
      <div class="wrap"><table><thead><tr><th>Nama</th><th>Paket</th><th>Biaya</th><th>Status</th><th>Aksi</th></tr></thead><tbody id="customerrows"></tbody></table></div>
    </section>

    <section id="packages" class="panel hidden">
      <h3>Paket Internet</h3>
      <form id="packageform">
        <input type="hidden" id="pid"><input id="pname" placeholder="Nama paket" required>
        <input id="pspeed" placeholder="Kecepatan (misal: 10 Mbps)"><input id="pfee" type="number" placeholder="Harga bulanan" required>
        <input id="pdesc" placeholder="Keterangan"><button id="psavebtn">Simpan paket</button>
        <button type="button" class="secondary" onclick="resetPackage()">Batal</button>
      </form>
      <div id="packagerows"></div>
    </section>

    <section id="payments" class="panel hidden">
      <h3>Catat Pembayaran</h3>
      <form id="paymentform">
        <select id="paycustomer" required></select><input id="payamount" type="number" placeholder="Nominal pembayaran" required>
        <input id="paydate" type="date" required>
        <div class="grid"><select id="paymonth"></select><select id="paystatus"><option value="paid">Bayar (Lunas)</option><option value="unpaid">Belum Bayar (Tunggakan)</option></select></div>
        <select id="paymethod"><option value="Cash">Cash</option><option value="Transfer">Transfer</option></select>
        <input id="paynote" placeholder="Catatan"><button>Simpan pembayaran</button>
      </form>
      <h3>Riwayat pembayaran</h3>
      <div class="wrap"><table><thead><tr><th>Tanggal</th><th>Nama</th><th>Nominal</th><th>Aksi</th></tr></thead><tbody id="paymentrows"></tbody></table></div>
    </section>

    <section id="expenses" class="panel hidden">
      <h3>Catat Pengeluaran / Terpakai</h3>
      <form id="expenseform">
        <input id="expamount" type="number" placeholder="Nominal terpakai (misal: 150000)" required>
        <input id="expdate" type="date" required><input id="expnote" placeholder="Keperluan (misal: Beli kabel)" required>
        <button>Simpan pengeluaran</button>
      </form>
      <div id="expsummary"></div>
      <h3>Riwayat pengeluaran</h3>
      <div class="wrap"><table><thead><tr><th>Tanggal</th><th>Keperluan</th><th>Nominal</th><th>Aksi</th></tr></thead><tbody id="expenserows"></tbody></table></div>
    </section>

    <section id="arrears" class="panel hidden">
      <h3>Rekap Tunggakan Bulanan</h3>
      <input id="arrearmonth" type="month"><button type="button" onclick="loadArrears()">Tampilkan</button><div id="arrearrows"></div>
    </section>

    <section id="reports" class="panel hidden">
      <h3>Laporan</h3>
      <input id="reportmonth" type="month"><button type="button" onclick="loadReport()">Tampilkan</button><div id="reportdata"></div>
      <button type="button" class="secondary no-print" onclick="window.print()">Cetak</button>
    </section>
  </section>
</main>

<div id="invmodal" class="modal-bg hidden" onclick="if(event.target===this)closeInv()">
  <div class="modal-box">
    <h3 style="margin:0 0 6px">Preview Invoice / Struk</h3>
    <canvas id="invcanvas" width="600" height="760" class="hidden"></canvas>
    <img id="invpreview" alt="Preview Invoice">
    <div class="modal-btns">
      <button type="button" onclick="downloadInv()">⬇ Simpan Gambar</button>
      <button type="button" style="background:#16a34a" onclick="shareInvWA()">📲 Kirim WA</button>
      <button type="button" id="copyinvbtn" style="background:#0284c7" onclick="copyInvText()">📋 Salin Teks</button>
      <button type="button" class="secondary" onclick="closeInv()">Tutup</button>
    </div>
  </div>
</div>

<footer class="site-footer">
  <div class="footer-inner">
    <span>© 2021 <strong>IDNET2021</strong>. All rights reserved.</span>
    <span class="online-dot">● Online</span>
  </div>
</footer>

<script>
const $=id=>document.getElementById(id);
let customers=[],packages=[],payments=[],expenses=[],currentInvData=null,logoImgCache=null;
const today=new Date().toISOString().slice(0,10);
const monthNow=today.slice(0,7);
$('paydate').value=today;$('expdate').value=today;$('arrearmonth').value=monthNow;$('reportmonth').value=monthNow;
const NAMA_BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
function labelBulan(ym){if(!/^\d{4}-\d{2}$/.test(ym||''))return ym||'-';const [y,m]=ym.split('-').map(Number);return (NAMA_BULAN[m-1]||m)+' '+y;}
function isiPilihanBulan(){
  const [y0,m0]=monthNow.split('-').map(Number);const opts=[];
  for(let offset=-12;offset<=6;offset++){let y=y0,m=m0+offset;while(m<1){m+=12;y--;}while(m>12){m-=12;y++;}const ym=y+'-'+String(m).padStart(2,'0');opts.push('<option value="'+ym+'">Tagihan '+labelBulan(ym)+' ('+ym+')</option>');}
  $('paymonth').innerHTML=opts.join('');$('paymonth').value=monthNow;
}
isiPilihanBulan();
const money=n=>'Rp'+Number(n||0).toLocaleString('id-ID');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isPaid=p=>(p.status||'paid')!=='unpaid';
const payBulan=p=>/^\d{4}-\d{2}$/.test(p.billing_month||'')?p.billing_month:String(p.payment_date||'').slice(0,7);
const expBulan=x=>String(x.expense_date||'').slice(0,7);
function toggleNav(){$('mainnav').classList.toggle('hidden');}
async function api(path,opt={}){
  const r=await fetch('/api'+path,{...opt,headers:{'Content-Type':'application/json',...(opt.headers||{})}});
  const d=await r.json().catch(()=>({error:'Jawaban server tidak valid'}));
  if(!r.ok)throw Error(d.error||'Terjadi kesalahan');return d;
}
async function initialize(){
  try{
    const s=await api('/status');$('setup').classList.toggle('hidden',s.admin_exists);$('login').classList.toggle('hidden',!s.admin_exists);
    if(s.admin_exists){try{await api('/me');openApp()}catch(e){}}
  }catch(e){$('setup').classList.remove('hidden');$('setupmsg').textContent=e.message;}
}
async function createAdmin(){
  try{await api('/setup',{method:'POST',body:JSON.stringify({setup_key:$('setupkey').value,username:$('newuser').value,password:$('newpass').value})});
  $('setupmsg').textContent='Admin berhasil dibuat. Silakan login.';$('setup').classList.add('hidden');$('login').classList.remove('hidden');$('username').value=$('newuser').value;}catch(e){$('setupmsg').textContent=e.message}
}
async function login(){
  try{await api('/login',{method:'POST',body:JSON.stringify({username:$('username').value,password:$('password').value})});
  if($('username').value)$('adminname').textContent=$('username').value;openApp();}catch(e){$('loginmsg').textContent=e.message}
}
async function logout(){try{await api('/logout',{method:'POST'})}catch(e){}location.reload();}
async function openApp(){$('setup').classList.add('hidden');$('login').classList.add('hidden');$('app').classList.remove('hidden');await refresh();}
function page(id){
  document.querySelectorAll('#app .panel, #app #dashboard').forEach(x=>x.classList.add('hidden'));
  $(id).classList.remove('hidden');
  document.querySelectorAll('.tab-btn[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===id));
}
async function refresh(){
  const d=await api('/data');customers=d.customers||[];packages=d.packages||[];payments=d.payments||[];expenses=d.expenses||[];
  render();await loadArrears();await loadReport();
}
function sendReminderById(id){
  const c=customers.find(x=>Number(x.id)===Number(id));if(!c)return;
  const phone=String(c.phone||'').replace(/\D/g,'').replace(/^0/,'62');
  const msg=encodeURIComponent('Halo '+c.name+', pengingat tagihan internet IDNET2021 periode '+labelBulan(monthNow)+' sebesar '+money(c.monthly_fee||0)+'. Terima kasih.');
  if(phone)window.open('https://wa.me/'+phone+'?text='+msg,'_blank','noopener');
  else alert('Nomor WhatsApp '+c.name+' belum diisi.');
}
function openBillingById(id){
  const c=customers.find(x=>Number(x.id)===Number(id));if(!c)return;
  page('payments');$('paycustomer').value=c.id;$('payamount').value=c.monthly_fee||'';$('paymonth').value=monthNow;$('paystatus').value='paid';$('paynote').value='Tagihan '+labelBulan(monthNow);
}
function closeInv(){$('invmodal').classList.add('hidden');}
function getBrandLogo(onReady){
  if(logoImgCache&&logoImgCache.complete&&logoImgCache.naturalWidth>0){onReady(logoImgCache);return;}
  const img=new Image();
  img.crossOrigin='anonymous';
  img.onload=()=>{logoImgCache=img;onReady(img);};
  img.onerror=()=>onReady(null);
  img.src='https://raw.githubusercontent.com/idnet2021/idnet2021-payment/refs/heads/main/file_0000000030a08207894fe9bb284b3744.png';
}
function getArrearsForCustomer(c){
  const cid=Number(c.id);
  const custPayments=payments.filter(p=>Number(p.customer_id)===cid);
  const paidSet=new Set(custPayments.filter(p=>isPaid(p)).map(p=>payBulan(p)).filter(m=>/^\d{4}-\d{2}$/.test(m)));
  const monthsWithHistory=custPayments.map(p=>payBulan(p)).filter(m=>/^\d{4}-\d{2}$/.test(m)).sort();
  const startYM=monthsWithHistory[0]||monthNow;
  const [sy,sm]=startYM.split('-').map(Number);
  const [ey,em]=monthNow.split('-').map(Number);
  const unpaidMonths=[];
  let y=sy,m=sm,guard=0;
  while((y<ey||(y===ey&&m<=em))&&guard<60){
    const ym=y+'-'+String(m).padStart(2,'0');
    if(!paidSet.has(ym))unpaidMonths.push(ym);
    m++;if(m>12){m=1;y++;}guard++;
  }
  const fee=Number(c.monthly_fee||0);
  const monthsCount=unpaidMonths.length;
  const totalDue=monthsCount*fee;
  const labels=unpaidMonths.map(ym=>labelBulan(ym));
  return {unpaidMonths,labels,monthsCount,totalDue};
}
function makeInvoice(opts){
  let inv={};
  if(opts.type==='payment'){
    const p=payments.find(x=>Number(x.id)===Number(opts.id));if(!p)return;
    const c=customers.find(x=>Number(x.id)===Number(p.customer_id))||{};
    inv={no:'INV-'+String(p.id).padStart(5,'0'),name:p.customer_name||c.name||'Pelanggan',phone:c.phone||'',pkg:c.package_name||'Paket Internet',period:labelBulan(payBulan(p)),date:p.payment_date,method:p.method||'Cash',amount:Number(p.amount||0),paid:isPaid(p),note:p.notes||'-',arrearsMonths:[],monthsCount:0};
  }else{
    const c=customers.find(x=>Number(x.id)===Number(opts.id));if(!c)return;
    const arr=getArrearsForCustomer(c);
    const hasArrears=arr.monthsCount>1;
    inv={no:'TAG-'+monthNow.replace('-','')+'-'+c.id,name:c.name,phone:c.phone||'',pkg:c.package_name||'Paket Internet',period:hasArrears?(arr.monthsCount+' Bulan ('+arr.labels[0]+' - '+arr.labels[arr.labels.length-1]+')'):labelBulan(monthNow),date:today,method:'-',amount:arr.totalDue>0?arr.totalDue:Number(c.monthly_fee||0),paid:false,note:hasArrears?'Akumulasi tunggakan tagihan bulanan':'Tagihan bulanan layanan internet',arrearsMonths:arr.labels,monthsCount:arr.monthsCount};
  }
  currentInvData=inv;
  getBrandLogo(logo=>{drawInvoiceCanvas(inv,logo);$('invmodal').classList.remove('hidden');});
}
function drawInvoiceCanvas(inv,logo){
  const cv=$('invcanvas'),ctx=cv.getContext('2d');
  const hasArrearsList=!inv.paid&&Array.isArray(inv.arrearsMonths)&&inv.arrearsMonths.length>0;
  cv.height=760+(hasArrearsList?64:0);
  const W=cv.width,H=cv.height;
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,W,H);
  const grad=ctx.createLinearGradient(0,0,W,160);grad.addColorStop(0,'#051c3b');grad.addColorStop(1,'#0c588d');
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,160);
  let textX=36;
  if(logo){
    const maxH=68,maxW=130;
    const ratio=Math.min(maxW/logo.naturalWidth,maxH/logo.naturalHeight);
    const lw=Math.round(logo.naturalWidth*ratio),lh=Math.round(logo.naturalHeight*ratio);
    const ly=32+Math.round((maxH-lh)/2);
    ctx.fillStyle='rgba(255,255,255,0.12)';ctx.beginPath();ctx.roundRect(32,28,lw+16,lh+12,12);ctx.fill();
    ctx.drawImage(logo,40,ly,lw,lh);
    textX=40+lw+22;
  }
  ctx.fillStyle='#ffffff';ctx.font='bold 26px Segoe UI, Arial, sans-serif';ctx.fillText('IDNET2021',textX,58);
  ctx.font='15px Segoe UI, Arial, sans-serif';ctx.fillStyle='#bae6fd';ctx.fillText('ISP Billing & Internet Service',textX,85);
  ctx.font='bold 15px Segoe UI, Arial, sans-serif';ctx.fillStyle='#f0fdfa';ctx.fillText('No: '+inv.no,textX,122);
  const badgeLabel=inv.paid?'✓ LUNAS':(inv.monthsCount>1?'TUNGGAKAN ('+inv.monthsCount+' BLN)':'BELUM BAYAR');
  ctx.fillStyle=inv.paid?'#16a34a':(inv.monthsCount>1?'#d97706':'#dc2626');
  ctx.beginPath();ctx.roundRect(W-234,46,198,44,22);ctx.fill();
  ctx.fillStyle='#ffffff';ctx.font='bold 15px Segoe UI, Arial, sans-serif';ctx.textAlign='center';
  ctx.fillText(badgeLabel,W-135,74);ctx.textAlign='left';
  const rows=[['Nama Pelanggan',inv.name],['Paket Layanan',inv.pkg],['Periode Tagihan',inv.period],['Tanggal',inv.date],['Metode Bayar',inv.method],['Catatan',inv.note]];
  let y=210;
  rows.forEach(([label,val])=>{
    ctx.fillStyle='#64748b';ctx.font='16px Segoe UI, Arial, sans-serif';ctx.fillText(label,36,y);
    ctx.fillStyle='#0f172a';ctx.font='bold 17px Segoe UI, Arial, sans-serif';ctx.textAlign='right';ctx.fillText(String(val).slice(0,36),W-36,y);ctx.textAlign='left';
    ctx.strokeStyle='#e2e8f0';ctx.beginPath();ctx.moveTo(36,y+18);ctx.lineTo(W-36,y+18);ctx.stroke();y+=53;
  });
  if(hasArrearsList){
    const daftarBulan=inv.arrearsMonths.join(', ');
    ctx.fillStyle='#fffbeb';ctx.beginPath();ctx.roundRect(36,y-6,W-72,58,10);ctx.fill();
    ctx.strokeStyle='#fcd34d';ctx.stroke();
    ctx.fillStyle='#92400e';ctx.font='bold 14px Segoe UI, Arial, sans-serif';ctx.fillText('Bulan Belum Lunas ('+inv.monthsCount+' bulan):',50,y+16);
    ctx.fillStyle='#78350f';ctx.font='14px Segoe UI, Arial, sans-serif';ctx.fillText(daftarBulan.slice(0,62),50,y+38);
    y+=66;
  }
  ctx.fillStyle='#f1f5f9';ctx.beginPath();ctx.roundRect(36,y+10,W-72,95,14);ctx.fill();
  ctx.fillStyle='#475569';ctx.font='bold 16px Segoe UI, Arial, sans-serif';ctx.fillText(hasArrearsList?'TOTAL AKUMULASI TAGIHAN':'TOTAL TAGIHAN',56,y+46);
  ctx.fillStyle=hasArrearsList?'#dc2626':'#0d9488';ctx.font='bold 32px Segoe UI, Arial, sans-serif';ctx.textAlign='right';ctx.fillText(money(inv.amount),W-56,y+78);ctx.textAlign='left';
  ctx.fillStyle='#64748b';ctx.font='14px Segoe UI, Arial, sans-serif';ctx.textAlign='center';
  ctx.fillText('Terima kasih atas kepercayaan Anda menggunakan IDNET2021.',W/2,H-55);
  ctx.fillText('Simpan gambar ini sebagai bukti transaksi yang sah.',W/2,H-32);ctx.textAlign='left';
  $('invpreview').src=cv.toDataURL('image/png');
}
function downloadInv(){
  if(!currentInvData)return;
  const a=document.createElement('a');
  a.download='Invoice-'+currentInvData.name.replace(/\s+/g,'_')+'-'+currentInvData.period+'.png';
  a.href=$('invcanvas').toDataURL('image/png');a.click();
}
function formatInvText(inv){
  const statusText=inv.paid?'LUNAS (Terima kasih)':(inv.monthsCount>1?'TUNGGAKAN ('+inv.monthsCount+' BULAN)':'BELUM BAYAR');
  const lines=[
    '*IDNET2021 - '+(inv.paid?'BUKTI PEMBAYARAN':'TAGIHAN INTERNET')+'*',
    'No. Ref: '+inv.no,
    'Nama: '+inv.name,
    'Paket: '+inv.pkg,
    'Periode: '+inv.period,
    'Tanggal: '+inv.date,
    'Status: '+statusText,
    'Metode: '+inv.method
  ];
  if(!inv.paid&&Array.isArray(inv.arrearsMonths)&&inv.arrearsMonths.length>0){
    lines.push('Daftar Bulan Tunggakan: '+inv.arrearsMonths.join(', '));
  }
  lines.push('Total Akumulasi: *'+money(inv.amount)+'*');
  lines.push('Catatan: '+inv.note);
  return lines.join('\n');
}
async function copyInvText(){
  if(!currentInvData)return;
  const text=formatInvText(currentInvData);
  const btn=$('copyinvbtn');
  try{
    if(navigator.clipboard&&window.isSecureContext){
      await navigator.clipboard.writeText(text);
    }else{
      const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';
      document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);
    }
    if(btn){const old=btn.textContent;btn.textContent='✓ Tersalin';setTimeout(()=>{btn.textContent=old;},1600);}
  }catch(e){prompt('Salin teks ringkasan berikut secara manual:',text);}
}
async function shareInvWA(){
  if(!currentInvData)return;
  const text='Halo '+currentInvData.name+', berikut '+(currentInvData.paid?'bukti pembayaran':'invoice tagihan')+' internet IDNET2021 periode '+currentInvData.period+' sebesar '+money(currentInvData.amount)+'.';
  if(navigator.canShare){
    $('invcanvas').toBlob(async blob=>{
      const file=new File([blob],'invoice.png',{type:'image/png'});
      if(navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Invoice IDNET2021',text});return;}
    });
  }
  downloadInv();
  const phone=String(currentInvData.phone||'').replace(/\D/g,'').replace(/^0/,'62');
  if(phone)window.open('https://wa.me/'+phone+'?text='+encodeURIComponent(text),'_blank','noopener');
  else alert('Gambar tersimpan! Silakan kirim manual karena nomor WA pelanggan belum diisi.');
}
function renderCustomers(){
  const q=($('csearch')?.value||'').trim().toLowerCase();
  const list=customers.filter(c=>!q||String(c.name||'').toLowerCase().includes(q)||String(c.package_name||'').toLowerCase().includes(q)||String(c.address||'').toLowerCase().includes(q));
  $('customerrows').innerHTML=list.map(c=>'<tr><td>'+esc(c.name)+'<br><small>'+esc(c.phone||'-')+' • '+esc(c.address||'-')+'</small></td><td>'+esc(c.package_name||'-')+'</td><td>'+money(c.monthly_fee)+'</td><td>'+(c.status==='active'?'Aktif':'Nonaktif')+'</td><td><button type="button" class="small" onclick="editCustomer('+c.id+')">Edit</button><button type="button" class="small danger" onclick="deleteCustomer('+c.id+')">Hapus</button></td></tr>').join('');
}
function renderExpenses(){
  const monthExpList=expenses.filter(x=>expBulan(x)===monthNow);
  const expTotal=monthExpList.reduce((a,x)=>a+Number(x.amount),0);
  const monthPaidList=payments.filter(p=>payBulan(p)===monthNow&&isPaid(p));
  const revTotal=monthPaidList.reduce((a,p)=>a+Number(p.amount),0);
  const remTotal=revTotal-expTotal;
  $('expsummary').innerHTML='<p><small>Bulan <b>'+esc(labelBulan(monthNow))+'</b> — Pemasukan: <b>'+money(revTotal)+'</b> | Terpakai: <b class="badge-due">'+money(expTotal)+'</b> | Sisa: <b class="'+(remTotal>=0?'badge-ok':'badge-due')+'">'+money(remTotal)+'</b></small></p>';
  $('expenserows').innerHTML=expenses.slice(0,100).map(x=>'<tr><td>'+esc(x.expense_date)+'</td><td>'+esc(x.notes||'-')+'<br><small>Bulan '+esc(expBulan(x)||'-')+'</small></td><td>'+money(x.amount)+'</td><td><button type="button" class="small danger" onclick="deleteExpense('+x.id+')">Hapus</button></td></tr>').join('');
}
function render(){
  const monthPaidList=payments.filter(p=>payBulan(p)===monthNow&&isPaid(p));
  const paidSet=new Set(monthPaidList.map(p=>Number(p.customer_id)));
  const active=customers.filter(c=>c.status==='active');
  const dueList=active.filter(c=>!paidSet.has(Number(c.id)));
  const revTotal=monthPaidList.reduce((a,p)=>a+Number(p.amount),0);
  const expTotal=expenses.filter(x=>expBulan(x)===monthNow).reduce((a,x)=>a+Number(x.amount),0);
  $('totalcust').textContent=active.length;$('paidcount').textContent=paidSet.size;$('duecount').textContent=dueList.length;
  $('revenue').textContent=money(revTotal);$('revsub').innerHTML='Terpakai: '+money(expTotal)+' • Sisa: '+money(revTotal-expTotal);
  const curPkg=$('cpackage').value;
  $('cpackage').innerHTML='<option value="">Pilih paket</option>'+packages.map(p=>'<option value="'+esc(p.name)+'">'+esc(p.name)+(p.speed?' ('+esc(p.speed)+')':'')+'</option>').join('');
  if(curPkg)$('cpackage').value=curPkg;
  const curCust=$('paycustomer').value;
  $('paycustomer').innerHTML='<option value="">Pilih pelanggan aktif</option>'+active.map(c=>'<option value="'+c.id+'">'+esc(c.name)+' ('+money(c.monthly_fee)+')</option>').join('');
  if(curCust)$('paycustomer').value=curCust;
  renderCustomers();renderExpenses();
  $('packagerows').innerHTML=packages.map(p=>'<div class="card"><b>'+esc(p.name)+'</b>'+(p.speed?' • <small>'+esc(p.speed)+'</small>':'')+' • '+money(p.monthly_fee)+(p.description?'<br><small>'+esc(p.description)+'</small>':'')+'<br><button type="button" class="small" onclick="editPackage('+p.id+')">Edit</button><button type="button" class="small danger" onclick="deletePackage('+p.id+')">Hapus</button></div>').join('');
  $('paymentrows').innerHTML=payments.slice(0,100).map(p=>{
    const stLabel=isPaid(p)?'<span class="badge-ok">Lunas</span>':'<span class="badge-due">Belum Bayar</span>';
    return '<tr><td>'+esc(p.payment_date)+'</td><td>'+esc(p.customer_name||'-')+'<br><small>Bulan '+esc(payBulan(p)||'-')+' • '+stLabel+' • '+esc(p.method||'Cash')+'</small></td><td>'+money(p.amount)+'</td><td><button type="button" class="small" style="background:#2563eb" onclick="makeInvoice({type:\'payment\',id:'+p.id+'})">🧾 Struk</button><button type="button" class="small danger" onclick="deletePayment('+p.id+')">Hapus</button></td></tr>';
  }).join('');
  $('dashdue').innerHTML=dueList.length?dueList.map(c=>{
    const pkg=packages.find(p=>p.name===c.package_name);
    const subText=pkg?.speed?esc(pkg.speed):(c.package_name?esc(c.package_name):money(c.monthly_fee||0));
    const isArrears=payments.some(p=>Number(p.customer_id)===Number(c.id)&&!isPaid(p));
    return '<div class="due-item"><div><div class="due-name">'+esc(c.name)+'</div><div class="due-pkg">'+subText+'</div></div><div class="due-actions"><span class="pill-status '+(isArrears?'pill-tunggakan':'pill-belum')+'">'+(isArrears?'Tunggakan':'Belum Bayar')+'</span><button type="button" class="warn-link" onclick="makeInvoice({type:\'due\',id:'+c.id+'})">🧾 Invoice</button><button type="button" class="warn-link" onclick="sendReminderById('+c.id+')">🕒 WA</button><button type="button" class="doc-btn" onclick="openBillingById('+c.id+')">📄</button></div></div>';
  }).join(''):'<p class="badge-ok">Semua '+active.length+' pelanggan aktif sudah lunas pada bulan '+esc(labelBulan(monthNow))+'.</p>';
}
function resetCustomer(){$('customerform').reset();$('cid').value='';$('csavebtn').textContent='Simpan pelanggan';}
function editCustomer(id){
  const c=customers.find(x=>Number(x.id)===Number(id));if(!c)return;
  $('cid').value=c.id;$('cname').value=c.name;$('cphone').value=c.phone||'';$('caddress').value=c.address||'';
  $('cpackage').value=c.package_name||'';$('cfee').value=c.monthly_fee||0;$('cstatus').value=c.status||'active';
  $('csavebtn').textContent='Update pelanggan';page('customers');
}
function resetPackage(){$('packageform').reset();$('pid').value='';$('psavebtn').textContent='Simpan paket';}
function editPackage(id){
  const p=packages.find(x=>Number(x.id)===Number(id));if(!p)return;
  $('pid').value=p.id;$('pname').value=p.name;$('pspeed').value=p.speed||'';$('pfee').value=p.monthly_fee||0;$('pdesc').value=p.description||'';
  $('psavebtn').textContent='Update paket';page('packages');
}
$('cpackage').addEventListener('change',()=>{const p=packages.find(x=>x.name===$('cpackage').value);if(p)$('cfee').value=p.monthly_fee;});
$('paycustomer').addEventListener('change',()=>{const c=customers.find(x=>Number(x.id)===Number($('paycustomer').value));if(c&&Number(c.monthly_fee)>0)$('payamount').value=c.monthly_fee;});
$('paydate').addEventListener('change',()=>{const ym=String($('paydate').value||'').slice(0,7);if(/^\d{4}-\d{2}$/.test(ym)&&$('paymonth').querySelector('option[value="'+ym+'"]'))$('paymonth').value=ym;});
$('customerform').addEventListener('submit',async e=>{e.preventDefault();const b={id:$('cid').value,name:$('cname').value,phone:$('cphone').value,address:$('caddress').value,package_name:$('cpackage').value,monthly_fee:Number($('cfee').value),status:$('cstatus').value};try{await api('/customers',{method:b.id?'PUT':'POST',body:JSON.stringify(b)});resetCustomer();await refresh();}catch(e){alert(e.message)}});
$('packageform').addEventListener('submit',async e=>{e.preventDefault();const id=$('pid').value;const b={id,name:$('pname').value,speed:$('pspeed').value,monthly_fee:Number($('pfee').value),description:$('pdesc').value};try{await api('/packages',{method:id?'PUT':'POST',body:JSON.stringify(b)});resetPackage();await refresh();}catch(e){alert(e.message)}});
$('paymentform').addEventListener('submit',async e=>{e.preventDefault();try{await api('/payments',{method:'POST',body:JSON.stringify({customer_id:Number($('paycustomer').value),amount:Number($('payamount').value),payment_date:$('paydate').value,billing_month:$('paymonth').value||String($('paydate').value||'').slice(0,7),status:$('paystatus').value,method:$('paymethod').value,notes:$('paynote').value})});$('payamount').value='';$('paynote').value='';await refresh();alert('Pembayaran berhasil disimpan');}catch(e){alert(e.message)}});
$('expenseform').addEventListener('submit',async e=>{e.preventDefault();try{await api('/expenses',{method:'POST',body:JSON.stringify({amount:Number($('expamount').value),expense_date:$('expdate').value,notes:$('expnote').value})});$('expamount').value='';$('expnote').value='';await refresh();alert('Pengeluaran berhasil disimpan');}catch(e){alert(e.message)}});
async function deleteCustomer(id){if(!confirm('Hapus pelanggan ini?'))return;try{await api('/customers?id='+id,{method:'DELETE'});await refresh()}catch(e){alert(e.message)}}
async function deletePackage(id){if(!confirm('Hapus paket ini?'))return;try{await api('/packages?id='+id,{method:'DELETE'});await refresh()}catch(e){alert(e.message)}}
async function deletePayment(id){if(!confirm('Hapus data pembayaran ini?'))return;try{await api('/payments?id='+id,{method:'DELETE'});await refresh()}catch(e){alert(e.message)}}
async function deleteExpense(id){if(!confirm('Hapus data pengeluaran ini?'))return;try{await api('/expenses?id='+id,{method:'DELETE'});await refresh()}catch(e){alert(e.message)}}
async function loadArrears(){
  try{
    const m=$('arrearmonth').value||monthNow;const d=await api('/arrears?month='+encodeURIComponent(m));const list=d.items||[];
    if(!list.length){$('arrearrows').innerHTML='<p class="badge-ok">Tidak ada tunggakan pada bulan '+esc(labelBulan(m))+' (semua lunas).</p>';return;}
    const rows=list.map(c=>'<tr><td>'+esc(c.name)+'<br><small>'+money(c.monthly_fee)+'/bln</small></td><td>'+esc(c.package_name||'-')+'</td><td><b>'+Number(c.months_count||1)+' bln</b><br><small class="badge-due">'+esc((c.unpaid_months||[]).join(', '))+'</small></td><td><b class="badge-due">'+money(c.total_due||c.monthly_fee)+'</b></td></tr>').join('');
    $('arrearrows').innerHTML='<p><small>Total tunggakan: <b class="badge-due">'+money(d.total_arrears||0)+'</b></small></p><div class="wrap"><table><tr><th>Nama</th><th>Paket</th><th>Bulan</th><th>Total</th></tr>'+rows+'</table></div>';
  }catch(e){$('arrearrows').textContent=e.message}
}
async function loadReport(){
  try{
    const m=$('reportmonth').value||monthNow;const d=await api('/report?month='+encodeURIComponent(m));
    const expTotal=Number(d.expense_total||0);const netTotal=Number(d.net_total!=null?d.net_total:(Number(d.total||0)-expTotal));
    const expRows=(d.expenses||[]).map(x=>'<tr><td>'+esc(x.expense_date)+'</td><td>'+esc(x.notes||'-')+'</td><td><span class="badge-due">-'+money(x.amount)+'</span></td></tr>').join('');
    $('reportdata').innerHTML='<h3>Total Lunas ('+esc(labelBulan(m))+'): '+money(d.total)+'</h3><p><small>'+d.count+' lunas • Terpakai: '+money(expTotal)+' • Sisa: '+money(netTotal)+'</small></p><div class="wrap"><table><tr><th>Tanggal</th><th>Nama / Keperluan</th><th>Nominal</th></tr>'+d.items.map(p=>'<tr><td>'+esc(p.payment_date)+'</td><td>'+esc(p.customer_name||'-')+'</td><td>'+money(p.amount)+'</td></tr>').join('')+expRows+'</table></div>';
  }catch(e){$('reportdata').textContent=e.message}
}
initialize();
</script>
</body>
</html>`;

function json(data,status=200,headers={}){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json;charset=utf-8',...headers}});}
function b64(bytes){let s='';for(const b of bytes)s+=String.fromCharCode(b);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function unb64(s){s=s.replace(/-/g,'+').replace(/_/g,'/');return Uint8Array.from(atob(s),c=>c.charCodeAt(0));}
async function hmac(value,secret){const key=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b64(new Uint8Array(await crypto.subtle.sign('HMAC',key,enc.encode(value))));}
async function passwordHash(password,salt){const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:unb64(salt),iterations:100000,hash:'SHA-256'},key,256);return b64(new Uint8Array(bits));}
async function makePassword(password){const salt=b64(crypto.getRandomValues(new Uint8Array(16)));return salt+'.'+await passwordHash(password,salt);}
async function verifyPassword(password,stored){const parts=String(stored||'').split('.');if(parts.length!==2)return false;return (await passwordHash(password,parts[0]))===parts[1];}
function getCookie(req){const all=req.headers.get('Cookie')||'';const item=all.split(';').map(x=>x.trim()).find(x=>x.startsWith('idnet_session='));return item?item.slice('idnet_session='.length):'';}
function getSecret(env){return env?.AUTH_SECRET || FALLBACK_SECRET;}
async function createToken(username,secret){const payload=b64(enc.encode(JSON.stringify({username,exp:Date.now()+7*24*60*60*1000})));return payload+'.'+await hmac(payload,secret);}
async function checkToken(req,secret){try{const token=getCookie(req);if(!token||!secret)return false;const parts=token.split('.');if(parts.length!==2)return false;if(await hmac(parts[0],secret)!==parts[1])return false;const data=JSON.parse(dec.decode(unb64(parts[0])));return !!data.username&&data.exp>Date.now();}catch(e){return false}}
function monthRange(startYM,endYM){if(!startYM||!endYM||startYM>endYM)return endYM?[endYM]:[];const [sy,sm]=startYM.split('-').map(Number);const [ey,em]=endYM.split('-').map(Number);let y=sy,m=sm,guard=0;const out=[];while((y<ey||(y===ey&&m<=em))&&guard<60){out.push(`${y}-${String(m).padStart(2,'0')}`);m++;if(m>12){m=1;y++;}guard++;}return out;}

async function ensureSchema(db){
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS admins (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL)'),
    db.prepare("CREATE TABLE IF NOT EXISTS customers (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, phone TEXT, address TEXT, package_name TEXT, monthly_fee INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'active')"),
    db.prepare('CREATE TABLE IF NOT EXISTS packages (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, speed TEXT, monthly_fee INTEGER NOT NULL DEFAULT 0, description TEXT)'),
    db.prepare("CREATE TABLE IF NOT EXISTS payments (id INTEGER PRIMARY KEY AUTOINCREMENT, customer_id INTEGER NOT NULL, amount INTEGER NOT NULL, payment_date TEXT NOT NULL, billing_month TEXT, status TEXT NOT NULL DEFAULT 'paid', method TEXT NOT NULL DEFAULT 'Cash', notes TEXT)"),
    db.prepare('CREATE TABLE IF NOT EXISTS expenses (id INTEGER PRIMARY KEY AUTOINCREMENT, amount INTEGER NOT NULL, expense_date TEXT NOT NULL, notes TEXT)')
  ]);
  const pkgCols=(await db.prepare('PRAGMA table_info(packages)').all()).results||[];
  if(!pkgCols.some(c=>c.name==='speed'))await db.prepare('ALTER TABLE packages ADD COLUMN speed TEXT').run();
  const payCols=(await db.prepare('PRAGMA table_info(payments)').all()).results||[];
  if(!payCols.some(c=>c.name==='billing_month'))await db.prepare('ALTER TABLE payments ADD COLUMN billing_month TEXT').run();
  if(!payCols.some(c=>c.name==='status'))await db.prepare("ALTER TABLE payments ADD COLUMN status TEXT NOT NULL DEFAULT 'paid'").run();
  if(!payCols.some(c=>c.name==='method'))await db.prepare("ALTER TABLE payments ADD COLUMN method TEXT NOT NULL DEFAULT 'Cash'").run();
}

async function apiHandler(req,env,url){
  const path=url.pathname.replace(/^\/api/,'');const method=req.method;const db=env.IDNET_DB || env.DB;const authSecret=getSecret(env);
  if(!db)return json({error:'Binding database D1 (IDNET_DB / DB) tidak ditemukan.'},500);
  await ensureSchema(db);
  if(path==='/status'&&method==='GET'){const row=await db.prepare('SELECT COUNT(*) AS total FROM admins').first();return json({admin_exists:Number(row.total)>0});}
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
    const admin=await db.prepare('SELECT id,username,password_hash FROM admins WHERE username=?').bind(String(b.username||'').trim()).first();
    if(!admin||!(await verifyPassword(b.password||'',admin.password_hash)))return json({error:'Username atau password salah.'},401);
    const token=await createToken(admin.username,authSecret);
    return json({ok:true},200,{'set-cookie':'idnet_session='+token+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=604800'});
  }
  if(path==='/logout'&&method==='POST')return json({ok:true},200,{'set-cookie':'idnet_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0'});
  if(path==='/me'&&method==='GET')return await checkToken(req,authSecret)?json({ok:true}):json({error:'Login diperlukan.'},401);
  if(!await checkToken(req,authSecret))return json({error:'Silakan login kembali.'},401);
  if(path==='/data'&&method==='GET'){
    const [c,p,pay,exp]=await Promise.all([
      db.prepare('SELECT * FROM customers ORDER BY name').all(),
      db.prepare('SELECT * FROM packages ORDER BY monthly_fee').all(),
      db.prepare('SELECT payments.*,customers.name AS customer_name FROM payments LEFT JOIN customers ON customers.id=payments.customer_id ORDER BY payments.id DESC LIMIT 200').all(),
      db.prepare('SELECT * FROM expenses ORDER BY id DESC LIMIT 200').all()
    ]);
    return json({customers:c.results,packages:p.results,payments:pay.results,expenses:exp.results});
  }
  if(path==='/customers'&&(method==='POST'||method==='PUT')){
    const b=await req.json();if(!String(b.name||'').trim())return json({error:'Nama pelanggan wajib diisi.'},400);
    if(method==='PUT'){const id=Number(b.id);if(!id)return json({error:'ID pelanggan tidak valid.'},400);await db.prepare('UPDATE customers SET name=?,phone=?,address=?,package_name=?,monthly_fee=?,status=? WHERE id=?').bind(b.name.trim(),b.phone||'',b.address||'',b.package_name||'',Number(b.monthly_fee||0),b.status||'active',id).run();}
    else{await db.prepare('INSERT INTO customers(name,phone,address,package_name,monthly_fee,status) VALUES(?,?,?,?,?,?)').bind(b.name.trim(),b.phone||'',b.address||'',b.package_name||'',Number(b.monthly_fee||0),b.status||'active').run();}
    return json({ok:true});
  }
  if(path==='/customers'&&method==='DELETE'){
    const id=Number(url.searchParams.get('id'));if(!id)return json({error:'ID pelanggan tidak valid.'},400);
    const used=await db.prepare('SELECT COUNT(*) AS total FROM payments WHERE customer_id=?').bind(id).first();
    if(Number(used.total)>0)return json({error:'Pelanggan memiliki riwayat pembayaran. Ubah status menjadi Nonaktif saja.'},409);
    await db.prepare('DELETE FROM customers WHERE id=?').bind(id).run();return json({ok:true});
  }
  if(path==='/packages'&&(method==='POST'||method==='PUT')){
    const b=await req.json();if(!String(b.name||'').trim())return json({error:'Nama paket wajib.'},400);
    if(method==='PUT'){const id=Number(b.id);if(!id)return json({error:'ID paket tidak valid.'},400);await db.prepare('UPDATE packages SET name=?,speed=?,monthly_fee=?,description=? WHERE id=?').bind(b.name.trim(),b.speed||'',Number(b.monthly_fee||0),b.description||'',id).run();}
    else{await db.prepare('INSERT INTO packages(name,speed,monthly_fee,description) VALUES(?,?,?,?)').bind(b.name.trim(),b.speed||'',Number(b.monthly_fee||0),b.description||'').run();}
    return json({ok:true});
  }
  if(path==='/packages'&&method==='DELETE'){
    const id=Number(url.searchParams.get('id'));if(!id)return json({error:'ID paket tidak valid.'},400);
    const pkg=await db.prepare('SELECT name FROM packages WHERE id=?').bind(id).first();
    if(pkg){const used=await db.prepare('SELECT COUNT(*) AS total FROM customers WHERE package_name=?').bind(pkg.name).first();if(Number(used.total)>0)return json({error:'Paket masih digunakan oleh pelanggan.'},409);}
    await db.prepare('DELETE FROM packages WHERE id=?').bind(id).run();return json({ok:true});
  }
  if(path==='/payments'&&method==='POST'){
    const b=await req.json();if(!b.customer_id||!b.payment_date||Number(b.amount)<=0)return json({error:'Data pembayaran belum lengkap.'},400);
    const st=b.status==='unpaid'?'unpaid':'paid';const mt=String(b.method||'Cash').trim()||'Cash';
    const rawMonth=String(b.billing_month||b.payment_date||'').slice(0,7);
    const billingMonth=/^\d{4}-\d{2}$/.test(rawMonth)?rawMonth:String(b.payment_date).slice(0,7);
    await db.prepare('INSERT INTO payments(customer_id,amount,payment_date,billing_month,status,method,notes) VALUES(?,?,?,?,?,?,?)').bind(Number(b.customer_id),Number(b.amount),b.payment_date,billingMonth,st,mt,b.notes||'').run();
    return json({ok:true});
  }
  if(path==='/payments'&&method==='DELETE'){const id=Number(url.searchParams.get('id'));if(!id)return json({error:'ID pembayaran tidak valid.'},400);await db.prepare('DELETE FROM payments WHERE id=?').bind(id).run();return json({ok:true});}
  if(path==='/expenses'&&method==='POST'){const b=await req.json();if(!b.expense_date||Number(b.amount)<=0)return json({error:'Data pengeluaran belum lengkap.'},400);await db.prepare('INSERT INTO expenses(amount,expense_date,notes) VALUES(?,?,?)').bind(Number(b.amount),b.expense_date,String(b.notes||'').trim()).run();return json({ok:true});}
  if(path==='/expenses'&&method==='DELETE'){const id=Number(url.searchParams.get('id'));if(!id)return json({error:'ID pengeluaran tidak valid.'},400);await db.prepare('DELETE FROM expenses WHERE id=?').bind(id).run();return json({ok:true});}
  if(path==='/arrears'&&method==='GET'){
    const rawTarget=url.searchParams.get('month')||new Date().toISOString().slice(0,7);
    const targetMonth=/^\d{4}-\d{2}$/.test(rawTarget)?rawTarget:new Date().toISOString().slice(0,7);
    const [custRes,payRes]=await Promise.all([db.prepare("SELECT * FROM customers WHERE status='active' ORDER BY name").all(),db.prepare('SELECT customer_id,payment_date,billing_month,status FROM payments').all()]);
    const paidByCust=new Map();const minMonthByCust=new Map();
    for(const p of (payRes.results||[])){
      const m=/^\d{4}-\d{2}$/.test(p.billing_month||'')?p.billing_month:String(p.payment_date||'').slice(0,7);
      if(!/^\d{4}-\d{2}$/.test(m))continue;
      const cid=Number(p.customer_id);
      if(!minMonthByCust.has(cid)||m<minMonthByCust.get(cid))minMonthByCust.set(cid,m);
      if((p.status||'paid')!=='unpaid'){if(!paidByCust.has(cid))paidByCust.set(cid,new Set());paidByCust.get(cid).add(m);}
    }
    const items=[];let totalArrears=0;
    for(const c of (custRes.results||[])){
      const cid=Number(c.id);const months=monthRange(minMonthByCust.get(cid)||targetMonth,targetMonth);
      const paidSet=paidByCust.get(cid)||new Set();const unpaidMonths=months.filter(m=>!paidSet.has(m));
      if(unpaidMonths.length>0){const totalDue=unpaidMonths.length*Number(c.monthly_fee||0);totalArrears+=totalDue;items.push({...c,unpaid_months:unpaidMonths,months_count:unpaidMonths.length,total_due:totalDue});}
    }
    return json({items,total_arrears:totalArrears});
  }
  if(path==='/report'&&method==='GET'){
    const rawMonth=url.searchParams.get('month')||new Date().toISOString().slice(0,7);
    const month=/^\d{4}-\d{2}$/.test(rawMonth)?rawMonth:new Date().toISOString().slice(0,7);
    const [d,expRes]=await Promise.all([
      db.prepare("SELECT payments.*,customers.name AS customer_name FROM payments LEFT JOIN customers ON customers.id=payments.customer_id WHERE COALESCE(NULLIF(payments.billing_month,''),substr(payments.payment_date,1,7))=? AND COALESCE(payments.status,'paid')!='unpaid' ORDER BY payments.payment_date DESC").bind(month).all(),
      db.prepare('SELECT * FROM expenses WHERE substr(expense_date,1,7)=? ORDER BY expense_date DESC, id DESC').bind(month).all()
    ]);
    const total=d.results.reduce((sum,p)=>sum+Number(p.amount),0);
    const expenseTotal=(expRes.results||[]).reduce((sum,x)=>sum+Number(x.amount),0);
    return json({items:d.results,expenses:expRes.results||[],total,expense_total:expenseTotal,net_total:total-expenseTotal,count:d.results.length});
  }
  return json({error:'Alamat API tidak ditemukan.'},404);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      try { return await apiHandler(request, env, url); }
      catch (e) { return json({ error: String(e?.message || e) }, 500); }
    }
    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=UTF-8",
        "x-content-type-options": "nosniff",
        "referrer-policy": "same-origin",
        "content-security-policy": "default-src 'self'; img-src 'self' https://raw.githubusercontent.com data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'"
      }
    });
  }
};
