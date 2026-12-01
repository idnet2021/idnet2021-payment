
const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0d172a">
<title>IDNET2021 Payment</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f2f5fa;color:#17243b;font-family:Arial, sans-serif}
header{background:#0d172a;color:white;padding:20px}
header h2{margin:0}header small{color:#a9bdd5}
main{max-width:1000px;margin:auto;padding:15px}
.panel,.card{background:white;border:1px solid #e3e9f1;border-radius:14px;padding:16px;margin-bottom:14px}
#login{max-width:420px;margin:50px auto}
input,select,textarea{width:100%;padding:12px;border:1px solid #d5deea;border-radius:9px;margin:5px 0;font-size:15px}
button{background:#0d9488;color:white;border:0;border-radius:9px;padding:11px 14px;font-weight:bold;margin:4px 2px;cursor:pointer}
.secondary{background:#e8edf5;color:#17243b}
.danger{background:#b42318}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.cards{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.card small{color:#718096}.number{font-size:24px;font-weight:bold;margin-top:8px}
.tabs{display:flex;overflow:auto;gap:5px;margin:12px 0}
.tabs button{white-space:nowrap}
.hidden{display:none!important}
.row{display:flex;gap:8px;flex-wrap:wrap}
.row>*{flex:1;min-width:130px}
.tablewrap{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:14px}
td,th{text-align:left;padding:10px 7px;border-bottom:1px solid #e5eaf1}
th{color:#718096}
.muted{color:#718096;font-size:13px}
.message{padding:10px;background:#fff4df;border-radius:8px;margin:8px 0}
footer{text-align:center;padding:20px;color:#718096;font-size:12px}
@media(min-width:700px){.cards{grid-template-columns:repeat(4,1fr)}main{padding:24px}}
</style>
</head>
<body>
<header><h2>🌐 IDNET2021</h2><small>Payment & Customer Management</small></header>

<section id="setup" class="panel" style="max-width:430px;margin:35px auto">
<h3>Buat Admin Pertama</h3>
<p class="muted">Buat akun administrator untuk mengelola aplikasi.</p>
<input id="setupkey" type="password" placeholder="SETUP KEY">
<input id="newuser" placeholder="Username admin">
<input id="newpass" type="password" placeholder="Password admin">
<button style="width:100%" onclick="createAdmin()">Buat Admin</button>
<p id="setupmsg" class="muted"></p>
</section>

<section id="login" class="panel hidden">
<h3>Login Administrator</h3>
<input id="username" placeholder="Username">
<input id="password" type="password" placeholder="Password">
<button style="width:100%" onclick="login()">Masuk</button>
<p id="loginmsg" class="muted"></p>
</section>

<main id="app" class="hidden">
<div class="cards">
<div class="card"><small>Pelanggan aktif</small><div class="number" id="totalcust">0</div></div>
<div class="card"><small>Sudah bayar bulan ini</small><div class="number" id="paidcount">0</div></div>
<div class="card"><small>Belum bayar bulan ini</small><div class="number" id="duecount">0</div></div>
<div class="card"><small>Pemasukan bulan ini</small><div class="number" id="revenue">Rp0</div></div>
</div>

<div class="tabs">
<button onclick="showPage('dashboard')">Dashboard</button>
<button onclick="showPage('customers')">Pelanggan</button>
<button onclick="showPage('packages')">Paket</button>
<button onclick="showPage('payments')">Pembayaran</button>
<button onclick="showPage('arrears')">Tunggakan</button>
<button onclick="showPage('reports')">Laporan</button>
<button class="secondary" onclick="logout()">Keluar</button>
</div>

<section id="dashboard" class="panel">
<h3>Dashboard</h3>
<div id="dashdue"></div>
</section>

<section id="customers" class="panel hidden">
<h3>Data Pelanggan</h3>
<form id="customerform">
<input type="hidden" id="cid">
<input id="cname" placeholder="Nama pelanggan" required>
<div class="row">
<input id="cphone" placeholder="Nomor WhatsApp">
<input id="caddress" placeholder="Alamat">
</div>
<div class="row">
<select id="cpackage"></select>
<input id="cfee" type="number" min="0" placeholder="Biaya bulanan (Rp)" required>
</div>
<select id="cstatus"><option value="active">Aktif</option><option value="inactive">Nonaktif</option></select>
<button type="submit">Simpan pelanggan</button>
<button type="button" class="secondary" onclick="resetCustomer()">Batal</button>
</form>
<div class="tablewrap">
<table><thead><tr><th>Nama</th><th>Telepon</th><th>Paket</th><th>Biaya</th><th>Status</th><th>Aksi</th></tr></thead>
<tbody id="customerrows"></tbody></table>
</div>
</section>

<section id="packages" class="panel hidden">
<h3>Paket Internet</h3>
<form id="packageform">
<input id="pname" placeholder="Nama paket" required>
<input id="pfee" type="number" min="0" placeholder="Harga per bulan (Rp)" required>
<input id="pdesc" placeholder="Keterangan paket">
<button type="submit">Simpan paket</button>
</form>
<div id="packagerows"></div>
</section>

<section id="payments" class="panel hidden">
<h3>Catat Pembayaran</h3>
<form id="paymentform">
<select id="paycustomer" required></select>
<div class="row">
<input id="payamount" type="number" min="1" placeholder="Nominal pembayaran" required>
<input id="paydate" type="date" required>
</div>
<input id="paynote" placeholder="Catatan pembayaran (opsional)">
<button type="submit">Simpan pembayaran</button>
</form>
<h3>Riwayat Pembayaran</h3>
<div class="tablewrap"><table>
<thead><tr><th>Tanggal</th><th>Nama</th><th>Nominal</th><th>Catatan</th></tr></thead>
<tbody id="paymentrows"></tbody></table></div>
</section>

<section id="arrears" class="panel hidden">
<h3>Pelanggan Menunggak</h3>
<input id="arrearmonth" type="month">
<button onclick="loadArrears()">Tampilkan</button>
<div id="arrearrows"></div>
</section>

<section id="reports" class="panel hidden">
<h3>Laporan Pemasukan</h3>
<input id="reportmonth" type="month">
<button onclick="loadReport()">Tampilkan laporan</button>
<div id="reportdata"></div>
<button class="secondary" onclick="window.print()">Cetak laporan</button>
</section>
</main>
<footer>IDNET2021 • Sistem Pembayaran Internet</footer>

<script>
const $=id=>document.getElementById(id);
let customers=[],packages=[],payments=[];
const today=new Date().toISOString().slice(0,10);
const monthNow=today.slice(0,7);
$('paydate').value=today;
$('arrearmonth').value=monthNow;
$('reportmonth').value=monthNow;

const money=n=>'Rp'+Number(n||0).toLocaleString('id-ID');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

async function api(path,opt={}){
 const r=await fetch('/api'+path,{
  ...opt,
  headers:{'Content-Type':'application/json',...(opt.headers||{})}
 });
 const d=await r.json().catch(()=>({error:'Jawaban server tidak valid'}));
 if(!r.ok)throw Error(d.error||'Terjadi kesalahan');
 return d;
}

async function initialize(){
 try{
  const s=await api('/status');
  if(!s.admin_exists){
   $('setup').classList.remove('hidden');
  }else{
   $('setup').classList.add('hidden');
   $('login').classList.remove('hidden');
   try{
    await api('/me');
    openApp();
   }catch(e){}
  }
 }catch(e){
  $('setupmsg').textContent='Gagal menghubungi server: '+e.message;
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
 }catch(e){$('setupmsg').textContent=e.message}
}

async function login(){
 try{
  await api('/login',{method:'POST',body:JSON.stringify({
   username:$('username').value,
   password:$('password').value
  })});
  $('loginmsg').textContent='';
  openApp();
 }catch(e){$('loginmsg').textContent=e.message}
}

async function logout(){
 try{await api('/logout',{method:'POST'})}catch(e){}
 location.reload();
}

async function openApp(){
 $('setup').classList.add('hidden');
 $('login').classList.add('hidden');
 $('app').classList.remove('hidden');
 await refresh();
}

function showPage(id){
 document.querySelectorAll('main section').forEach(x=>x.classList.add('hidden'));
 $(id).classList.remove('hidden');
}

async function refresh(){
 const d=await api('/data');
 customers=d.customers;
 packages=d.packages;
 payments=d.payments;
 render();
 await loadArrears();
 await loadReport();
}

function render(){
 const paid=new Set(payments.filter(p=>p.payment_date?.slice(0,7)===monthNow).map(p=>p.customer_id));
 const active=customers.filter(c=>c.status==='active');
 $('totalcust').textContent=active.length;
 $('paidcount').textContent=paid.size;
 $('duecount').textContent=active.filter(c=>!paid.has(c.id)).length;
 $('revenue').textContent=money(payments.filter(p=>p.payment_date?.slice(0,7)===monthNow).reduce((a,p)=>a+Number(p.amount),0));

 $('cpackage').innerHTML='<option value="">Pilih paket</option>'+packages.map(p=>'<option value="'+esc(p.name)+'">'+esc(p.name)+'</option>').join('');
 $('paycustomer').innerHTML=active.map(c=>'<option value="'+c.id+'">'+esc(c.name)+'</option>').join('');

 $('customerrows').innerHTML=customers.map(c=>'<tr><td>'+esc(c.name)+'</td><td>'+esc(c.phone)+'</td><td>'+esc(c.package_name)+'</td><td>'+money(c.monthly_fee)+'</td><td>'+esc(c.status)+'</td><td><button class="secondary" onclick="editCustomer('+c.id+')">Edit</button><button class="danger" onclick="deleteCustomer('+c.id+')">Hapus</button></td></tr>').join('');

 $('packagerows').innerHTML=packages.map(p=>'<div style="padding:10px;border-bottom:1px solid #eee">'+esc(p.name)+' • '+money(p.monthly_fee)+' • '+esc(p.description)+' <button class="danger" onclick="deletePackage('+p.id+')">Hapus</button></div>').join('');

 $('paymentrows').innerHTML=payments.slice(0,100).map(p=>'<tr><td>'+esc(p.payment_date)+'</td><td>'+esc(p.customer_name)+'</td><td>'+money(p.amount)+'</td><td>'+esc(p.notes)+'</td></tr>').join('');

 const due=active.filter(c=>!paid.has(c.id));
 $('dashdue').innerHTML=due.length?due.map(c=>'<p>'+esc(c.name)+' — '+money(c.monthly_fee)+' <span class="muted">Belum bayar</span></p>').join(''):'Tidak ada tunggakan bulan ini.';
}

function resetCustomer(){
 $('customerform').reset();
 $('cid').value='';
}

function editCustomer(id){
 const c=customers.find(x=>x.id===id);
 if(!c)return;
 $('cid').value=c.id;
 $('cname').value=c.name;
 $('cphone').value=c.phone||'';
 $('caddress').value=c.address||'';
 $('cpackage').value=c.package_name||'';
 $('cfee').value=c.monthly_fee||0;
 $('cstatus').value=c.status||'active';
 showPage('customers');
}

$('cpackage').addEventListener('change',()=>{
 const p=packages.find(x=>x.name===$('cpackage').value);
 if(p)$('cfee').value=p.monthly_fee;
});

$('customerform').addEventListener('submit',async e=>{
 e.preventDefault();
 const b={
  id:$('cid').value,
  name:$('cname').value,
  phone:$('cphone').value,
  address:$('caddress').value,
  package_name:$('cpackage').value,
  monthly_fee:Number($('cfee').value),
  status:$('cstatus').value
 };
 try{
  await api('/customers',{method:b.id?'PUT':'POST',body:JSON.stringify(b)});
  resetCustomer();
  await refresh();
 }catch(e){alert(e.message)}
});

$('packageform').addEventListener('submit',async e=>{
 e.preventDefault();
 try{
  await api('/packages',{method:'POST',body:JSON.stringify({
   name:$('pname').value,
   monthly_fee:Number($('pfee').value),
   description:$('pdesc').value
  })});
  $('packageform').reset();
  await refresh();
 }catch(e){alert(e.message)}
});

$('paymentform').addEventListener('submit',async e=>{
 e.preventDefault();
 try{
  await api('/payments',{method:'POST',body:JSON.stringify({
   customer_id:Number($('paycustomer').value),
   amount:Number($('payamount').value),
   payment_date:$('paydate').value,
   notes:$('paynote').value
  })});
  $('payamount').value='';
  $('paynote').value='';
  await refresh();
  alert('Pembayaran berhasil disimpan');
 }catch(e){alert(e.message)}
});

async function deleteCustomer(id){
 if(!confirm('Hapus pelanggan ini?'))return;
 try{await api('/customers?id='+id,{method:'DELETE'});await refresh()}
 catch(e){alert(e.message)}
}

async function deletePackage(id){
 if(!confirm('Hapus paket ini?'))return;
 try{await api('/packages?id='+id,{method:'DELETE'});await refresh()}
 catch(e){alert(e.message)}
}

async function loadArrears(){
 try{
  const m=$('arrearmonth').value||monthNow;
  const d=await api('/arrears?month='+encodeURIComponent(m));
  $('arrearrows').innerHTML=d.items.length?
   '<div class="tablewrap"><table><tr><th>Nama</th><th>Paket</th><th>Tagihan</th></tr>'+
   d.items.map(c=>'<tr><td>'+esc(c.name)+'</td><td>'+esc(c.package_name)+'</td><td>'+money(c.monthly_fee)+'</td></tr>').join('')+
   '</table></div>':'Tidak ada tunggakan.';
 }catch(e){$('arrearrows').textContent=e.message}
}

async function loadReport(){
 try{
  const m=$('reportmonth').value||monthNow;
  const d=await api('/report?month='+encodeURIComponent(m));
  $('reportdata').innerHTML='<h3>Total: '+money(d.total)+'</h3><p>'+d.count+' transaksi</p><div class="tablewrap"><table><tr><th>Tanggal</th><th>Nama</th><th>Nominal</th></tr>'+
   d.items.map(p=>'<tr><td>'+esc(p.payment_date)+'</td><td>'+esc(p.customer_name)+'</td><td>'+money(p.amount)+'</td></tr>').join('')+
   '</table></div>';
 }catch(e){$('reportdata').textContent=e.message}
}

initialize();
</script>
</body>
</html>`;

const enc = new TextEncoder();
const dec = new TextDecoder();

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
 const bin=atob(s);
 return Uint8Array.from(bin,c=>c.charCodeAt(0));
}

async function hmac(value,secret){
 const key=await crypto.subtle.importKey(
  'raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']
 );
 return b64(new Uint8Array(await crypto.subtle.sign('HMAC',key,enc.encode(value))));
}

async function passwordHash(password,salt){
 const key=await crypto.subtle.importKey(
  'raw',enc.encode(password),'PBKDF2',false,['deriveBits']
 );
 const bits=await crypto.subtle.deriveBits(
  {name:'PBKDF2',salt:unb64(salt),iterations:120000,hash:'SHA-256'},
  key,256
 );
 return b64(new Uint8Array(bits));
}

async function makePassword(password){
 const salt=b64(crypto.getRandomValues(new Uint8Array(16)));
 return salt+'.'+await passwordHash(password,salt);
}

async function verifyPassword(password,stored){
 const parts=stored.split('.');
 if(parts.length!==2)return false;
 return (await passwordHash(password,parts[0]))===parts[1];
}

function getCookie(req){
 const all=req.headers.get('Cookie')||'';
 const item=all.split(';').map(x=>x.trim()).find(x=>x.startsWith('idnet_session='));
 return item?item.slice('idnet_session='.length):'';
}

async function createToken(username,secret){
 const payload=b64(enc.encode(JSON.stringify({
  username,
  exp:Date.now()+7*24*60*60*1000
 })));
 return payload+'.'+await hmac(payload,secret);
}

async function checkToken(req,secret){
 try{
  const token=getCookie(req);
  if(!token||!secret)return false;
  const parts=token.split('.');
  if(parts.length!==2)return false;
  if(await hmac(parts[0],secret)!==parts[1])return false;
  const data=JSON.parse(dec.decode(unb64(parts[0])));
  return !!data.username&&data.exp>Date.now();
 }catch(e){return false}
}

async function apiHandler(req,env,url){
 const path=url.pathname.replace(/^\/api/,'');
 const method=req.method;

 if(path==='/status'&&method==='GET'){
  const row=await env.IDNET_DB.prepare('SELECT COUNT(*) AS total FROM admins').first();
  return json({admin_exists:Number(row.total)>0});
 }

 if(path==='/setup'&&method==='POST'){
  const b=await req.json();
  if(!env.SETUP_KEY||b.setup_key!==env.SETUP_KEY)
   return json({error:'Setup key salah.'},403);
  if(!b.username||!b.password||b.password.length<8)
   return json({error:'Username wajib diisi dan password minimal 8 karakter.'},400);
  const row=await env.IDNET_DB.prepare('SELECT COUNT(*) AS total FROM admins').first();
  if(Number(row.total)>0)
   return json({error:'Admin sudah dibuat. Silakan login.'},409);
  const hashed=await makePassword(b.password);
  await env.IDNET_DB.prepare(
   'INSERT INTO admins(username,password_hash) VALUES(?,?)'
  ).bind(b.username,hashed).run();
  return json({ok:true});
 }

 if(path==='/login'&&method==='POST'){
  const b=await req.json();
  const admin=await env.IDNET_DB.prepare(
   'SELECT id,username,password_hash FROM admins WHERE username=?'
  ).bind(b.username||'').first();
  if(!admin||!(await verifyPassword(b.password||'',admin.password_hash)))
   return json({error:'Username atau password salah.'},401);
  if(!env.AUTH_SECRET)
   return json({error:'AUTH_SECRET belum diatur.'},500);
  const token=await createToken(admin.username,env.AUTH_SECRET);
  return json({ok:true},200,{
   'set-cookie':'idnet_session='+token+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=604800'
  });
 }

 if(path==='/logout'&&method==='POST'){
  return json({ok:true},200,{
   'set-cookie':'idnet_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0'
  });
 }

 if(path==='/me'&&method==='GET'){
  const ok=await checkToken(req,env.AUTH_SECRET);
  return ok?json({ok:true}):json({error:'Login diperlukan.'},401);
 }

 if(!await checkToken(req,env.AUTH_SECRET))
  return json({error:'Silakan login terlebih dahulu.'},401);

 const db=env.IDNET_DB;

 if(path==='/data'&&method==='GET'){
  const [c,p,pay]=await Promise.all([
   db.prepare('SELECT * FROM customers ORDER BY name').all(),
   db.prepare('SELECT * FROM packages ORDER BY monthly_fee').all(),
   db.prepare('SELECT payments.*,customers.name AS customer_name FROM payments LEFT JOIN customers ON customers.id=payments.customer_id ORDER BY payments.id DESC LIMIT 200').all()
  ]);
  return json({
   customers:c.results,
   packages:p.results,
   payments:pay.results
  });
 }

 if(path==='/customers'&&(method==='POST'||method==='PUT')){
  const b=await req.json();
  if(!b.name||!String(b.name).trim())
   return json({error:'Nama pelanggan wajib diisi.'},400);
  if(method==='PUT'){
   await db.prepare(
    'UPDATE customers SET name=?,phone=?,address=?,package_name=?,monthly_fee=?,status=? WHERE id=?'
   ).bind(
    b.name,b.phone||'',b.address||'',b.package_name||'',
    Number(b.monthly_fee||0),b.status||'active',Number(b.id)
   ).run();
  }else{
   await db.prepare(
    'INSERT INTO customers(name,phone,address,package_name,monthly_fee,status) VALUES(?,?,?,?,?,?)'
   ).bind(
    b.name,b.phone||'',b.address||'',b.package_name||'',
    Number(b.monthly_fee||0),b.status||'active'
   ).run();
  }
  return json({ok:true});
 }

 if(path==='/customers'&&method==='DELETE'){
  const id=Number(url.searchParams.get('id'));
  if(!id)return json({error:'ID pelanggan tidak valid.'},400);
  await db.prepare('DELETE FROM customers WHERE id=?').bind(id).run();
  return json({ok:true});
 }

 if(path==='/packages'&&method==='POST'){
  const b=await req.json();
  if(!b.name)return json({error:'Nama paket wajib diisi.'},400);
  await db.prepare(
   'INSERT INTO packages(name,monthly_fee,description) VALUES(?,?,?)'
  ).bind(b.name,Number(b.monthly_fee||0),b.description||'').run();
  return json({ok:true});
 }

 if(path==='/packages'&&method==='DELETE'){
  const id=Number(url.searchParams.get('id'));
  if(!id)return json({error:'ID paket tidak valid.'},400);
  await db.prepare('DELETE FROM packages WHERE id=?').bind(id).run();
  return json({ok:true});
 }

 if(path==='/payments'&&method==='POST'){
  const b=await req.json();
  if(!b.customer_id||!b.payment_date||Number(b.amount)<=0)
   return json({error:'Data pembayaran belum lengkap.'},400);
  await db.prepare(
   'INSERT INTO payments(customer_id,amount,payment_date,notes) VALUES(?,?,?,?)'
  ).bind(
   Number(b.customer_id),Number(b.amount),b.payment_date,b.notes||''
  ).run();
  return json({ok:true});
 }

 if(path==='/arrears'&&method==='GET'){
  const month=url.searchParams.get('month')||new Date().toISOString().slice(0,7);
  const d=await db.prepare(
   "SELECT customers.* FROM customers WHERE status='active' AND NOT EXISTS (SELECT 1 FROM payments WHERE payments.customer_id=customers.id AND substr(payments.payment_date,1,7)=?) ORDER BY name"
  ).bind(month).all();
  return json({items:d.results});
 }

 if(path==='/report'&&method==='GET'){
  const month=url.searchParams.get('month')||new Date().toISOString().slice(0,7);
  const d=await db.prepare(
   "SELECT payments.*,customers.name AS customer_name FROM payments LEFT JOIN customers ON customers.id=payments.customer_id WHERE substr(payments.payment_date,1,7)=? ORDER BY payments.payment_date DESC"
  ).bind(month).all();
  const total=d.results.reduce((sum,p)=>sum+Number(p.amount),0);
  return json({items:d.results,total,count:d.results.length});
 }

 return json({error:'Alamat API tidak ditemukan.'},404);
}

export default {
 async fetch(req,env){
  const url=new URL(req.url);

  if(url.pathname.startsWith('/api/')){
   try{
    return await apiHandler(req,env,url);
   }catch(e){
    console.error('IDNET2021 API error:',e);
    return json({error:'Terjadi kesalahan server. Periksa konfigurasi Worker.'},500);
   }
  }

  return new Response(html,{
   headers:{
    'content-type':'text/html;charset=utf-8',
    'x-content-type-options':'nosniff',
    'referrer-policy':'same-origin',
    'content-security-policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'"
   }
  });
 }
};
