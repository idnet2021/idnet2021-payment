const enc = new TextEncoder();
const dec = new TextDecoder();

const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>IDNET2021 Payment</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f1f5f9;color:#17243b;font-family:Arial,sans-serif}
header{background:#0d172a;color:white;padding:20px}
main{max-width:950px;margin:auto;padding:15px}
.panel,.card{background:white;padding:16px;border-radius:12px;margin:12px 0;box-shadow:0 1px 3px rgba(0,0,0,.06)}
input,select,button{width:100%;padding:12px;margin:5px 0;border-radius:8px;border:1px solid #cbd5e1;font-size:15px;background:white}
button{background:#0d9488;color:white;border:0;font-weight:bold;cursor:pointer}
button.small{width:auto;padding:7px 12px;font-size:13px;margin:2px 4px 2px 0}
.secondary{background:#475569}
.danger{background:#dc2626}
.hidden{display:none!important}
.tabs{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
.tabs button{width:auto;padding:10px 14px;font-size:14px}
table{width:100%;border-collapse:collapse}
td,th{padding:8px;border-bottom:1px solid #e2e8f0;text-align:left;vertical-align:top}
.wrap{overflow:auto}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.card h2{margin:6px 0 0}
small{color:#64748b}
@media(min-width:700px){main{padding:25px}}
@media print{.tabs,header button,form,.no-print{display:none!important}body{background:white}.panel,.card{box-shadow:none;border:1px solid #ddd}}
</style>
</head>
<body>
<header><h2>IDNET2021</h2><small>Payment & Customer Management</small></header>
<main>
<section id="setup" class="panel hidden">
<h3>Buat Admin Pertama</h3>
<input id="setupkey" type="password" placeholder="SETUP KEY">
<input id="newuser" placeholder="Username admin">
<input id="newpass" type="password" placeholder="Password minimal 8 karakter">
<button onclick="createAdmin()">Buat Admin</button>
<p id="setupmsg"></p>
</section>

<section id="login" class="panel hidden">
<h3>Login Administrator</h3>
<input id="username" placeholder="Username">
<input id="password" type="password" placeholder="Password">
<button onclick="login()">Masuk</button>
<p id="loginmsg"></p>
</section>

<section id="app" class="hidden">
<div class="grid">
<div class="card"><small>Pelanggan aktif</small><h2 id="totalcust">0</h2></div>
<div class="card"><small>Sudah bayar (bulan ini)</small><h2 id="paidcount">0</h2></div>
<div class="card"><small>Belum bayar (bulan ini)</small><h2 id="duecount">0</h2></div>
<div class="card"><small>Pemasukan (bulan ini)</small><h2 id="revenue">Rp0</h2></div>
</div>

<div class="tabs">
<button onclick="page('dashboard')">Dashboard</button>
<button onclick="page('customers')">Pelanggan</button>
<button onclick="page('packages')">Paket</button>
<button onclick="page('payments')">Pembayaran</button>
<button onclick="page('arrears')">Tunggakan</button>
<button onclick="page('reports')">Laporan</button>
<button class="secondary" onclick="logout()">Keluar</button>
</div>

<section id="dashboard" class="panel">
<h3>Dashboard Tunggakan Bulan Ini</h3>
<div id="dashdue"></div>
</section>

<section id="customers" class="panel hidden">
<h3>Data Pelanggan</h3>
<form id="customerform">
<input type="hidden" id="cid">
<input id="cname" placeholder="Nama pelanggan" required>
<input id="cphone" placeholder="Nomor WhatsApp">
<input id="caddress" placeholder="Alamat">
<select id="cpackage"></select>
<input id="cfee" type="number" placeholder="Biaya bulanan" required>
<select id="cstatus"><option value="active">Aktif</option><option value="inactive">Nonaktif</option></select>
<button id="csavebtn">Simpan pelanggan</button>
<button type="button" class="secondary" onclick="resetCustomer()">Batal</button>
</form>
<input id="csearch" placeholder="Cari nama, paket, atau alamat..." oninput="renderCustomers()">
<div class="wrap"><table><thead><tr><th>Nama</th><th>Paket</th><th>Biaya</th><th>Status</th><th>Aksi</th></tr></thead>
<tbody id="customerrows"></tbody></table></div>
</section>

<section id="packages" class="panel hidden">
<h3>Paket Internet</h3>
<form id="packageform">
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
<h3>Catat Pembayaran</h3>
<form id="paymentform">
<select id="paycustomer" required></select>
<input id="payamount" type="number" placeholder="Nominal pembayaran" required>
<input id="paydate" type="date" required>
<input id="paynote" placeholder="Catatan">
<button>Simpan pembayaran</button>
</form>
<h3>Riwayat pembayaran</h3>
<div class="wrap"><table><thead><tr><th>Tanggal</th><th>Nama</th><th>Nominal</th><th>Aksi</th></tr></thead><tbody id="paymentrows"></tbody></table></div>
</section>

<section id="arrears" class="panel hidden">
<h3>Tunggakan</h3>
<input id="arrearmonth" type="month">
<button onclick="loadArrears()">Tampilkan</button>
<div id="arrearrows"></div>
</section>

<section id="reports" class="panel hidden">
<h3>Laporan</h3>
<input id="reportmonth" type="month">
<button onclick="loadReport()">Tampilkan</button>
<div id="reportdata"></div>
<button class="secondary no-print" onclick="window.print()">Cetak</button>
</section>
</section>
</main>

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
 const ctrl=new AbortController();
 const timer=setTimeout(()=>ctrl.abort(),12000);
 try{
  const r=await fetch('/api'+path,{
   ...opt,
   signal:ctrl.signal,
   headers:{'Content-Type':'application/json',...(opt.headers||{})}
  });
  const d=await r.json().catch(()=>({error:'Jawaban server tidak valid'}));
  if(!r.ok)throw Error(d.error||'Terjadi kesalahan');
  return d;
 }finally{
  clearTimeout(timer);
 }
}

async function initialize(){
 try{
  const s=await api('/status');
  $('setup').classList.toggle('hidden',s.admin_exists);
  $('login').classList.toggle('hidden',!s.admin_exists);
  if(s.admin_exists){
   try{
    await api('/me');
    await openApp();
   }catch(e){
    $('login').classList.remove('hidden');
   }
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
 }catch(e){$('setupmsg').textContent=e.message}
}

async function login(){
 try{
  await api('/login',{method:'POST',body:JSON.stringify({
   username:$('username').value,
   password:$('password').value
  })});
  await openApp();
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

function page(id){
 document.querySelectorAll('#app section').forEach(x=>x.classList.add('hidden'));
 $(id).classList.remove('hidden');
}

async function refresh(){
 const d=await api('/data');
 customers=d.customers||[];
 packages=d.packages||[];
 payments=d.payments||[];
 render();
 try{await loadArrears()}catch(e){}
 try{await loadReport()}catch(e){}
}

function renderCustomers(){
 const q=($('csearch')?.value||'').trim().toLowerCase();
 const list=customers.filter(c=>{
  if(!q)return true;
  return String(c.name||'').toLowerCase().includes(q)
   ||String(c.package_name||'').toLowerCase().includes(q)
   ||String(c.address||'').toLowerCase().includes(q);
 });
 $('customerrows').innerHTML=list.map(c=>'<tr><td>'+esc(c.name)+'<br><small>'+esc(c.phone||'-')+' • '+esc(c.address||'-')+'</small></td><td>'+esc(c.package_name||'-')+'</td><td>'+money(c.monthly_fee)+'</td><td>'+(c.status==='active'?'Aktif':'Nonaktif')+'</td><td><button class="small" onclick="editCustomer('+c.id+')">Edit</button><button class="small danger" onclick="deleteCustomer('+c.id+')">Hapus</button></td></tr>').join('');
}

function render(){
 const paid=new Set(payments.filter(p=>p.payment_date?.slice(0,7)===monthNow).map(p=>p.customer_id));
 const active=customers.filter(c=>c.status==='active');
 $('totalcust').textContent=active.length;
 $('paidcount').textContent=paid.size;
 $('duecount').textContent=active.filter(c=>!paid.has(c.id)).length;
 $('revenue').textContent=money(payments.filter(p=>p.payment_date?.slice(0,7)===monthNow).reduce((a,p)=>a+Number(p.amount),0));

 const curPkg=$('cpackage').value;
 $('cpackage').innerHTML='<option value="">Pilih paket</option>'+packages.map(p=>'<option value="'+esc(p.name)+'" data-fee="'+Number(p.monthly_fee||0)+'">'+esc(p.name)+(p.speed?' ('+esc(p.speed)+')':'')+'</option>').join('');
 if(curPkg)$('cpackage').value=curPkg;

 $('paycustomer').innerHTML='<option value="">Pilih pelanggan aktif</option>'+active.map(c=>'<option value="'+c.id+'" data-fee="'+Number(c.monthly_fee||0)+'">'+esc(c.name)+' ('+money(c.monthly_fee)+')</option>').join('');

 renderCustomers();

 $('packagerows').innerHTML=packages.map(p=>'<div class="card"><b>'+esc(p.name)+'</b>'+(p.speed?' • <small>'+esc(p.speed)+'</small>':'')+' • '+money(p.monthly_fee)+(p.description?'<br><small>'+esc(p.description)+'</small>':'')+'<br><button class="small" onclick="editPackage('+p.id+')">Edit</button><button class="small danger" onclick="deletePackage('+p.id+')">Hapus</button></div>').join('');

 $('paymentrows').innerHTML=payments.slice(0,100).map(p=>'<tr><td>'+esc(p.payment_date)+'</td><td>'+esc(p.customer_name||'-')+(p.notes?'<br><small>'+esc(p.notes)+'</small>':'')+'</td><td>'+money(p.amount)+'</td><td><button class="small danger" onclick="deletePayment('+p.id+')">Hapus</button></td></tr>').join('');

 const due=active.filter(c=>!paid.has(c.id));
 $('dashdue').innerHTML=due.length?due.map(c=>'<p>'+esc(c.name)+' — '+money(c.monthly_fee)+' <small>(Belum bayar)</small></p>').join(''):'Tidak ada tunggakan bulan ini.';

 if(typeof window.__dnetRefreshRekap==='function'){
  window.__dnetRefreshRekap();
 }
}

function resetCustomer(){
 $('customerform').reset();
 $('cid').value='';
 $('csavebtn').textContent='Simpan pelanggan';
}

function editCustomer(id){
 const c=customers.find(x=>Number(x.id)===Number(id));
 if(!c)return;
 $('cid').value=c.id;
 $('cname').value=c.name;
 $('cphone').value=c.phone||'';
 $('caddress').value=c.address||'';
 $('cpackage').value=c.package_name||'';
 $('cfee').value=c.monthly_fee||0;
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
 const p=packages.find(x=>x.name===$('cpackage').value);
 if(p)$('cfee').value=p.monthly_fee;
});

$('paycustomer').addEventListener('change',()=>{
 const c=customers.find(x=>Number(x.id)===Number($('paycustomer').value));
 if(c&&Number(c.monthly_fee)>0)$('payamount').value=c.monthly_fee;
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
  resetCustomer();await refresh();
 }catch(e){alert(e.message)}
});

$('packageform').addEventListener('submit',async e=>{
 e.preventDefault();
 const id=$('pid').value;
 const b={
  id,
  name:$('pname').value,
  speed:$('pspeed').value,
  monthly_fee:Number($('pfee').value),
  description:$('pdesc').value
 };
 try{
  await api('/packages',{method:id?'PUT':'POST',body:JSON.stringify(b)});
  resetPackage();await refresh();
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
  $('payamount').value='';$('paynote').value='';
  await refresh();alert('Pembayaran berhasil');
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

async function deletePayment(id){
 if(!confirm('Hapus data pembayaran ini?'))return;
 try{await api('/payments?id='+id,{method:'DELETE'});await refresh()}
 catch(e){alert(e.message)}
}

async function loadArrears(){
 try{
  const d=await api('/arrears?month='+encodeURIComponent($('arrearmonth').value||monthNow));
  $('arrearrows').innerHTML=d.items.length?
   '<div class="wrap"><table><tr><th>Nama</th><th>Paket</th><th>Tagihan</th></tr>'+
   d.items.map(c=>'<tr><td>'+esc(c.name)+'</td><td>'+esc(c.package_name||'-')+'</td><td>'+money(c.monthly_fee)+'</td></tr>').join('')+
   '</table></div>':'Tidak ada tunggakan';
 }catch(e){$('arrearrows').textContent=e.message}
}

async function loadReport(){
 try{
  const d=await api('/report?month='+encodeURIComponent($('reportmonth').value||monthNow));
  $('reportdata').innerHTML='<h3>Total: '+money(d.total)+'</h3><p>'+d.count+' transaksi</p><div class="wrap"><table><tr><th>Tanggal</th><th>Nama</th><th>Nominal</th></tr>'+
   d.items.map(p=>'<tr><td>'+esc(p.payment_date)+'</td><td>'+esc(p.customer_name||'-')+'</td><td>'+money(p.amount)+'</td></tr>').join('')+'</table></div>';
 }catch(e){$('reportdata').textContent=e.message}
}
initialize();
</script>
<script>
(function(){
  let busy=false;
  function rp(n){return 'Rp'+Number(n||0).toLocaleString('id-ID');}
  function parseRp(s){var a=String(s||'').replace(/[^\d]/g,'');return a?parseInt(a,10):0;}
  function ym(t){
    var s=String(t||'').trim();
    var m=s.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if(m)return m[1]+'-'+String(m[2]).padStart(2,'0');
    m=s.match(/(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
    if(m)return m[3]+'-'+String(m[2]).padStart(2,'0');
    return '';
  }
  function nowYM(){
    var d=new Date();
    return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
  }
  function listBln(awal,akhir){
    var out=[];
    if(!awal||!akhir||awal>akhir)return[akhir||nowYM()];
    var a=awal.split('-'),b=akhir.split('-');
    var y=parseInt(a[0],10),m=parseInt(a[1],10);
    var ey=parseInt(b[0],10),em=parseInt(b[1],10);
    var guard=0;
    while((y<ey||(y===ey&&m<=em))&&guard<60){
      out.push(y+'-'+String(m).padStart(2,'0'));
      m++;if(m>12){m=1;y++;}
      guard++;
    }
    return out;
  }
  function injectForm(){
    var sels=Array.prototype.slice.call(document.querySelectorAll('select'));
    var pSel=sels.find(function(s){return Array.prototype.slice.call(s.options).some(function(o){return /pilih pelanggan/i.test(o.text);});});
    if(!pSel)return;
    var box=pSel.closest('form,div,section')||pSel.parentElement;
    if(!box||box.querySelector('#dnet-bayar-opt'))return;

    var wrap=document.createElement('div');
    wrap.id='dnet-bayar-opt';
    wrap.setAttribute('style','display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0;');

    var sSt=document.createElement('select');
    sSt.id='dnet-st';
    sSt.setAttribute('style','padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;');
    sSt.innerHTML='<option value="Bayar">Bayar (Lunas)</option><option value="Belum Bayar">Belum Bayar (Tunggakan)</option>';

    var sMt=document.createElement('select');
    sMt.id='dnet-mt';
    sMt.setAttribute('style','padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;');
    sMt.innerHTML='<option value="Cash">Cash</option><option value="Transfer">Transfer</option>';

    wrap.appendChild(sSt);
    wrap.appendChild(sMt);

    var inputs=Array.prototype.slice.call(box.querySelectorAll('input,textarea'));
    var cat=inputs.find(function(el){return /catatan/i.test(el.placeholder||el.name||el.id||'');})||inputs[inputs.length-1];
    if(cat&&cat.parentElement){cat.parentElement.insertBefore(wrap,cat);}else{pSel.insertAdjacentElement('afterend',wrap);}

    var btn=Array.prototype.slice.call(box.querySelectorAll('button,input[type="submit"]')).find(function(b){return /simpan pembayaran/i.test(b.textContent||b.value||'');});
    if(btn&&!btn.dataset.dnetHook){
      btn.dataset.dnetHook='1';
      btn.addEventListener('click',function(){
        var st=document.getElementById('dnet-st')?document.getElementById('dnet-st').value:'Bayar';
        var mt=document.getElementById('dnet-mt')?document.getElementById('dnet-mt').value:'Cash';
        var lbl=st==='Bayar'?'Lunas':'Tunggakan';
        var tag='['+st+' - '+lbl+' | '+mt+']';
        var all=Array.prototype.slice.call(box.querySelectorAll('input,textarea'));
        var catEl=all.find(function(el){return /catatan/i.test(el.placeholder||el.name||el.id||'');});
        if(catEl&&catEl.value.indexOf(tag)===-1){
          catEl.value=catEl.value?(catEl.value+' '+tag):tag;
          catEl.dispatchEvent(new Event('input',{bubbles:true}));
          catEl.dispatchEvent(new Event('change',{bubbles:true}));
        }
      });
    }
  }
  function renderRekap(){
    var anchor=Array.prototype.slice.call(document.querySelectorAll('h1,h2,h3,h4,div')).find(function(el){return /riwayat pembayaran/i.test(el.textContent||'');})||document.querySelector('table');
    if(!anchor||!anchor.parentElement)return;

    var panel=document.getElementById('dnet-rekap-continue');
    if(!panel){
      panel=document.createElement('div');
      panel.id='dnet-rekap-continue';
      panel.setAttribute('style','margin:12px 0;padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;');
      anchor.parentElement.insertBefore(panel,anchor);
    }

    var pMap={};
    var sel=Array.prototype.slice.call(document.querySelectorAll('select')).find(function(s){return Array.prototype.slice.call(s.options).some(function(o){return /pilih pelanggan/i.test(o.text);});});
    if(sel){
      Array.prototype.slice.call(sel.options).forEach(function(o){
        var nm=o.text.replace(/pilih pelanggan.*/i,'').trim();
        if(nm)pMap[nm.toLowerCase()]={nama:nm,biaya:120000,mulai:'',lunas:{},belum:{}};
      });
    }

    var akhir=nowYM();
    Array.prototype.slice.call(document.querySelectorAll('table tr')).slice(1).forEach(function(tr){
      var tds=tr.querySelectorAll('td');
      if(tds.length<3)return;
      var tgl=ym(tds[0].textContent);
      if(!tgl)return;
      var nm=(tds[1].textContent||'').replace(/cash|transfer|belum bayar|sudah bayar|lunas|tunggakan/gi,'').replace(/\s+/g,' ').trim();
      if(!nm)return;
      var k=nm.toLowerCase();
      var nom=parseRp(tds[2].textContent)||120000;
      if(!pMap[k])pMap[k]={nama:nm,biaya:nom,mulai:tgl,lunas:{},belum:{}};
      if(nom)pMap[k].biaya=nom;
      if(!pMap[k].mulai||tgl<pMap[k].mulai)pMap[k].mulai=tgl;
      var isBelum=/belum\s*bayar|tunggakan/i.test(tr.textContent||'');
      if(isBelum){pMap[k].belum[tgl]=1;}else{pMap[k].lunas[tgl]=1;delete pMap[k].belum[tgl];}
    });

    var list=Object.keys(pMap).map(function(k){return pMap[k];});
    var htmlRows=list.map(function(p){
      var semua=listBln(p.mulai||akhir,akhir);
      var nunggak=[];
      var lunas=[];
      semua.forEach(function(b){
        if(p.lunas[b]){lunas.push(b);}else{nunggak.push(b);}
      });
      var total=nunggak.length*p.biaya;
      var stTxt=nunggak.length>0
        ?'<span style="color:#dc2626;font-weight:700;">Tunggakan ('+nunggak.length+' bln)</span>'
        :'<span style="color:#16a34a;font-weight:700;">Lunas</span>';
      return '<tr style="border-top:1px solid #e2e8f0;">'
        +'<td style="padding:5px 4px;font-weight:600;">'+p.nama+'<div style="font-size:11px;color:#64748b;">'+rp(p.biaya)+'/bln</div></td>'
        +'<td style="padding:5px 4px;">'+stTxt+'<div style="font-size:11px;color:#64748b;">Lunas: '+(lunas.join(', ')||'-')+' | Belum: '+(nunggak.join(', ')||'-')+'</div></td>'
        +'<td style="padding:5px 4px;text-align:right;font-weight:700;">'+rp(total)+'</td>'
        +'</tr>';
    }).join('');

    var nextHtml='<div style="font-weight:700;font-size:13px;margin-bottom:6px;">Rekap Bulanan Continue</div>'
      +'<table style="width:100%;border-collapse:collapse;font-size:12px;">'
      +'<thead><tr style="text-align:left;color:#475569;"><th style="padding:4px;">Pelanggan</th><th style="padding:4px;">Status Bulanan</th><th style="padding:4px;text-align:right;">Tunggakan</th></tr></thead>'
      +'<tbody>'+(htmlRows||'<tr><td colspan="3" style="padding:6px;color:#64748b;">Belum ada data.</td></tr>')+'</tbody>'
      +'</table>';

    if(panel.innerHTML!==nextHtml){
      panel.innerHTML=nextHtml;
    }
  }
  function run(){
    if(busy)return;
    busy=true;
    try{injectForm();renderRekap();}finally{busy=false;}
  }
  window.__dnetRefreshRekap=run;
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
})();
</script>
</body>
</html>`;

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
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:unb64(salt),iterations:100000,hash:'SHA-256'},key,256);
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

async function createToken(username,secret){
 const payload=b64(enc.encode(JSON.stringify({username,exp:Date.now()+7*24*60*60*1000})));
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

async function ensureSchema(db){
 await db.batch([
  db.prepare('CREATE TABLE IF NOT EXISTS admins (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL)'),
  db.prepare("CREATE TABLE IF NOT EXISTS customers (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, phone TEXT, address TEXT, package_name TEXT, monthly_fee INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'active')"),
  db.prepare('CREATE TABLE IF NOT EXISTS packages (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, speed TEXT, monthly_fee INTEGER NOT NULL DEFAULT 0, description TEXT)'),
  db.prepare('CREATE TABLE IF NOT EXISTS payments (id INTEGER PRIMARY KEY AUTOINCREMENT, customer_id INTEGER NOT NULL, amount INTEGER NOT NULL, payment_date TEXT NOT NULL, notes TEXT)')
 ]);
 const pkgCols=(await db.prepare('PRAGMA table_info(packages)').all()).results||[];
 if(!pkgCols.some(c=>c.name==='speed')){
  await db.prepare('ALTER TABLE packages ADD COLUMN speed TEXT').run();
 }
}

async function apiHandler(req,env,url){
 const path=url.pathname.replace(/^\/api/,'');
 const method=req.method;
 const db=env.DB || env.IDNET_DB;

 if(!db)return json({error:'Binding database D1 (DB / IDNET_DB) tidak ditemukan.'},500);
 await ensureSchema(db);

 if(path==='/status'&&method==='GET'){
  const row=await db.prepare('SELECT COUNT(*) AS total FROM admins').first();
  return json({admin_exists:Number(row.total)>0});
 }

 if(path==='/setup'&&method==='POST'){
  const b=await req.json();
  if(!env.SETUP_KEY)return json({error:'SETUP_KEY belum diatur di Worker Settings.'},500);
  if(b.setup_key!==env.SETUP_KEY)return json({error:'SETUP KEY salah.'},403);
  if(!b.username||!b.password||b.password.length<8)
   return json({error:'Username wajib dan password minimal 8 karakter.'},400);
  const row=await db.prepare('SELECT COUNT(*) AS total FROM admins').first();
  if(Number(row.total)>0)return json({error:'Admin sudah dibuat. Silakan login.'},409);
  const hashed=await makePassword(b.password);
  await db.prepare('INSERT INTO admins(username,password_hash) VALUES(?,?)').bind(b.username.trim(),hashed).run();
  return json({ok:true});
 }

 if(path==='/login'&&method==='POST'){
  const b=await req.json();
  const admin=await db.prepare('SELECT id,username,password_hash FROM admins WHERE username=?').bind(String(b.username||'').trim()).first();
  if(!admin||!(await verifyPassword(b.password||'',admin.password_hash)))
   return json({error:'Username atau password salah.'},401);
  if(!env.AUTH_SECRET)return json({error:'AUTH_SECRET belum diatur.'},500);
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
  return await checkToken(req,env.AUTH_SECRET)?json({ok:true}):json({error:'Login diperlukan.'},401);
 }

 if(!await checkToken(req,env.AUTH_SECRET))
  return json({error:'Silakan login kembali.'},401);

 if(path==='/data'&&method==='GET'){
  const [c,p,pay]=await Promise.all([
   db.prepare('SELECT * FROM customers ORDER BY name').all(),
   db.prepare('SELECT * FROM packages ORDER BY monthly_fee').all(),
   db.prepare('SELECT payments.*,customers.name AS customer_name FROM payments LEFT JOIN customers ON customers.id=payments.customer_id ORDER BY payments.id DESC LIMIT 200').all()
  ]);
  return json({customers:c.results,packages:p.results,payments:pay.results});
 }

 if(path==='/customers'&&(method==='POST'||method==='PUT')){
  const b=await req.json();
  if(!String(b.name||'').trim())return json({error:'Nama pelanggan wajib diisi.'},400);
  if(method==='PUT'){
   const id=Number(b.id);
   if(!id)return json({error:'ID pelanggan tidak valid.'},400);
   await db.prepare('UPDATE customers SET name=?,phone=?,address=?,package_name=?,monthly_fee=?,status=? WHERE id=?').bind(b.name.trim(),b.phone||'',b.address||'',b.package_name||'',Number(b.monthly_fee||0),b.status||'active',id).run();
  }else{
   await db.prepare('INSERT INTO customers(name,phone,address,package_name,monthly_fee,status) VALUES(?,?,?,?,?,?)').bind(b.name.trim(),b.phone||'',b.address||'',b.package_name||'',Number(b.monthly_fee||0),b.status||'active').run();
  }
  return json({ok:true});
 }

 if(path==='/customers'&&method==='DELETE'){
  const id=Number(url.searchParams.get('id'));
  if(!id)return json({error:'ID pelanggan tidak valid.'},400);
  const used=await db.prepare('SELECT COUNT(*) AS total FROM payments WHERE customer_id=?').bind(id).first();
  if(Number(used.total)>0)return json({error:'Pelanggan memiliki riwayat pembayaran. Ubah status menjadi Nonaktif saja.'},409);
  await db.prepare('DELETE FROM customers WHERE id=?').bind(id).run();
  return json({ok:true});
 }

 if(path==='/packages'&&(method==='POST'||method==='PUT')){
  const b=await req.json();
  if(!String(b.name||'').trim())return json({error:'Nama paket wajib.'},400);
  if(method==='PUT'){
   const id=Number(b.id);
   if(!id)return json({error:'ID paket tidak valid.'},400);
   await db.prepare('UPDATE packages SET name=?,speed=?,monthly_fee=?,description=? WHERE id=?').bind(b.name.trim(),b.speed||'',Number(b.monthly_fee||0),b.description||'',id).run();
  }else{
   await db.prepare('INSERT INTO packages(name,speed,monthly_fee,description) VALUES(?,?,?,?)').bind(b.name.trim(),b.speed||'',Number(b.monthly_fee||0),b.description||'').run();
  }
  return json({ok:true});
 }

 if(path==='/packages'&&method==='DELETE'){
  const id=Number(url.searchParams.get('id'));
  if(!id)return json({error:'ID paket tidak valid.'},400);
  const pkg=await db.prepare('SELECT name FROM packages WHERE id=?').bind(id).first();
  if(pkg){
   const used=await db.prepare('SELECT COUNT(*) AS total FROM customers WHERE package_name=?').bind(pkg.name).first();
   if(Number(used.total)>0)return json({error:'Paket masih digunakan oleh pelanggan.'},409);
  }
  await db.prepare('DELETE FROM packages WHERE id=?').bind(id).run();
  return json({ok:true});
 }

 if(path==='/payments'&&method==='POST'){
  const b=await req.json();
  if(!b.customer_id||!b.payment_date||Number(b.amount)<=0)return json({error:'Data pembayaran belum lengkap.'},400);
  await db.prepare('INSERT INTO payments(customer_id,amount,payment_date,notes) VALUES(?,?,?,?)').bind(Number(b.customer_id),Number(b.amount),b.payment_date,b.notes||'').run();
  return json({ok:true});
 }

 if(path==='/payments'&&method==='DELETE'){
  const id=Number(url.searchParams.get('id'));
  if(!id)return json({error:'ID pembayaran tidak valid.'},400);
  await db.prepare('DELETE FROM payments WHERE id=?').bind(id).run();
  return json({ok:true});
 }

 if(path==='/arrears'&&method==='GET'){
  const month=url.searchParams.get('month')||new Date().toISOString().slice(0,7);
  const d=await db.prepare("SELECT customers.* FROM customers WHERE status='active' AND NOT EXISTS (SELECT 1 FROM payments WHERE payments.customer_id=customers.id AND substr(payments.payment_date,1,7)=?) ORDER BY name").bind(month).all();
  return json({items:d.results});
 }

 if(path==='/report'&&method==='GET'){
  const month=url.searchParams.get('month')||new Date().toISOString().slice(0,7);
  const d=await db.prepare("SELECT payments.*,customers.name AS customer_name FROM payments LEFT JOIN customers ON customers.id=payments.customer_id WHERE substr(payments.payment_date,1,7)=? ORDER BY payments.payment_date DESC").bind(month).all();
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
    console.error('IDNET2021 error:',e);
    return json({error:String(e.message||e)},500);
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
