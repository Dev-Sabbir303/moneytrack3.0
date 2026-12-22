const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const cats={expense:['খাবার','বাজার','যাতায়াত','বিল','শিক্ষা','স্বাস্থ্য','বাসা ভাড়া','কেনাকাটা','অন্যান্য'],income:['বেতন','ব্যবসা','ফ্রিল্যান্সিং','উপহার','অন্যান্য']};
let transactions=JSON.parse(localStorage.getItem('moneytrack_tx')||'[]'),type='expense',filter='all',showBalance=true;
const money=n=>'৳'+Number(n||0).toLocaleString('en-BD',{maximumFractionDigits:2});
const today=()=>new Date().toISOString().slice(0,10);
const monthKey=d=>d.slice(0,7);
function persist(){localStorage.setItem('moneytrack_tx',JSON.stringify(transactions));render()}
function render(){let inc=transactions.filter(t=>t.type==='income').reduce((a,t)=>a+ +t.amount,0),exp=transactions.filter(t=>t.type==='expense').reduce((a,t)=>a+ +t.amount,0);
$('#balance').textContent=showBalance?money(inc-exp):'৳ •••••';$('#incomeTotal').textContent=money(inc);$('#expenseTotal').textContent=money(exp);
let now=monthKey(today()),mInc=transactions.filter(t=>t.type==='income'&&monthKey(t.date)===now).reduce((a,t)=>a+ +t.amount,0),mExp=transactions.filter(t=>t.type==='expense'&&monthKey(t.date)===now).reduce((a,t)=>a+ +t.amount,0);
$('#monthLabel').textContent='এই মাসে '+money(mInc-mExp);renderChart();let q=$('#search').value.toLowerCase();
let list=transactions.filter(t=>(filter==='all'||t.type===filter)&&(`${t.note} ${t.category}`.toLowerCase().includes(q))).sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);
$('#transactionList').innerHTML=list.length?list.slice(0,filter==='all'&&q===''?8:100).map(t=>`<article class="transaction"><div class="tx-icon">${t.type==='income'?'↗':'↘'}</div><div class="tx-info"><b>${esc(t.note||t.category)}</b><small>${esc(t.category)} · ${t.date}</small></div><div class="tx-right"><strong class="${t.type==='income'?'positive':'negative'}">${t.type==='income'?'+':'−'}${money(t.amount)}</strong><div class="tx-actions"><button data-edit="${t.id}">সম্পাদনা</button><button data-del="${t.id}">মুছুন</button></div></div></article>`).join(''):'<div class="empty-state">কোনো লেনদেন পাওয়া যায়নি।</div>';
$$('[data-edit]').forEach(b=>b.onclick=()=>edit(+b.dataset.edit));$$('[data-del]').forEach(b=>b.onclick=()=>del(+b.dataset.del))}
function renderChart(){let ts=transactions.filter(t=>$('#chartPeriod').value==='all'||monthKey(t.date)===monthKey(today()));let a=ts.filter(t=>t.type==='income').reduce((s,t)=>s+ +t.amount,0),b=ts.filter(t=>t.type==='expense').reduce((s,t)=>s+ +t.amount,0),max=Math.max(a,b,1);$('#bars').innerHTML=ts.length?`<div class="bar-group"><div class="bar in" style="height:${Math.max(3,a/max*82)}px"></div><div class="bar out" style="height:${Math.max(3,b/max*82)}px"></div><span class="bar-label">মোট</span></div><div style="align-self:center;font-size:11px;color:var(--muted);line-height:2">আয়: ${money(a)}<br>ব্যয়: ${money(b)}</div>`:'<div class="empty">হিসাব যোগ করলে চার্ট দেখা যাবে</div>'}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function setType(v){type=v;$$('.type-btn').forEach(b=>b.classList.toggle('selected',b.dataset.type===v));$('#category').innerHTML=cats[v].map(c=>`<option>${c}</option>`).join('')}
function openModal(){ $('#modal').classList.add('show');$('#editId').value='';$('#modalHeading').textContent='নতুন লেনদেন';$('#saveBtn').textContent='সেভ করুন';$('#amount').value='';$('#note').value='';$('#date').value=today();setType('expense')}
function closeModal(){$('#modal').classList.remove('show')}
function edit(id){let t=transactions.find(x=>x.id===id);if(!t)return;openModal();$('#editId').value=id;$('#modalHeading').textContent='লেনদেন সম্পাদনা';$('#saveBtn').textContent='আপডেট করুন';setType(t.type);$('#amount').value=t.amount;$('#category').value=t.category;$('#note').value=t.note;$('#date').value=t.date}
function del(id){if(confirm('এই লেনদেনটি মুছে ফেলতে চাও?')){transactions=transactions.filter(t=>t.id!==id);persist();toast('লেনদেন মুছে ফেলা হয়েছে')}}
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),1800)}
$('#transactionForm').onsubmit=e=>{e.preventDefault();let id=+$('#editId').value;let t={id:id||Date.now(),type,amount:+$('#amount').value,category:$('#category').value,note:$('#note').value.trim(),date:$('#date').value};if(id)transactions=transactions.map(x=>x.id===id?t:x);else transactions.push(t);persist();closeModal();toast(id?'হিসাব আপডেট হয়েছে':'নতুন হিসাব যোগ হয়েছে')};
$('#fab').onclick=$('#addNav').onclick=openModal;$('#closeModal').onclick=closeModal;$('#modal').onclick=e=>{if(e.target===$('#modal'))closeModal()};$$('.type-btn').forEach(b=>b.onclick=()=>setType(b.dataset.type));
$$('.filter').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;$$('.filter').forEach(x=>x.classList.toggle('active',x===b));render()});$('#search').oninput=render;$('#chartPeriod').onchange=renderChart;
$('#themeBtn').onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem('moneytrack_theme',document.body.classList.contains('dark')?'dark':'light');$('#themeBtn').textContent=document.body.classList.contains('dark')?'☀':'☾'};
if(localStorage.getItem('moneytrack_theme')==='dark'){document.body.classList.add('dark');$('#themeBtn').textContent='☀'}
$('#hideBalance').onclick=()=>{showBalance=!showBalance;render()};
$('#today').textContent=new Date().toLocaleDateString('bn-BD',{weekday:'long',day:'numeric',month:'long'});$('#monthLabel').textContent=new Date().toLocaleDateString('bn-BD',{month:'long',year:'numeric'});setType('expense');render();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.error));
