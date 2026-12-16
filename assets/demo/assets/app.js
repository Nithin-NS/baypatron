'use strict';
const paths={
overview:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
orders:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
table:'<rect x="5" y="7" width="14" height="10" rx="2"/><path d="M8 4v3m8-3v3M8 17v3m8-3v3"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
inventory:'<path d="m3 7 9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4m-9 4v10M8 5l9 4"/>',
users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1"/>',
staff:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
analytics:'<path d="M4 20h16M7 16v-5m5 5V5m5 11V8"/>',
settings:'<circle cx="12" cy="12" r="3"/><path d="m10 3-1 3-3 1-2 3 2 2-1 3 3 3 3-1 2 3 3-2 1-3 3-1 1-4-3-2-1-3-4-2z"/>',
store:'<path d="M3 10l2-6h14l2 6M4 10v10h16V10M3 10c0 3 4 3 5 0 1 3 3 3 4 0 1 3 3 3 4 0 1 3 5 3 5 0M9 20v-6h6v6"/>',
search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
bell:'<path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20h4"/>',
down:'<path d="m6 9 6 6 6-6"/>',chevrons:'<path d="m8 9 4-4 4 4m-8 6 4 4 4-4"/>',
close:'<path d="m6 6 12 12M18 6 6 18"/>',layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h18M10 10v11"/>',
revenue:'<circle cx="12" cy="12" r="9"/><path d="M15 8h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9m3-10v12"/>',
average:'<path d="M4 18 10 12l4 3 6-9m-5 0h5v5"/>',
arrow:'<path d="m9 6 6 6-6 6"/>',check:'<path d="m5 12 5 5L20 7"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||paths.overview)+'</svg>'}
function hydrate(root=document){root.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon)})}
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const pages=[['Overview','overview'],['Orders','orders'],['Table Management','table'],['Reservations','calendar'],['Menu Management','menu'],['Inventory','inventory'],['Customers','users'],['Staff','staff'],['Analytics','analytics'],['Settings','settings']];
let page='Overview',period='daily',selectedLocation='Harbor House';
let orders=[
{id:1048,table:4,customer:'Walk-in guest',total:86.50,status:'Preparing',time:'12:42 PM'},
{id:1047,table:2,customer:'Olivia Bennett',total:124.00,status:'Ready',time:'12:38 PM'},
{id:1046,table:7,customer:'Walk-in guest',total:58.75,status:'Pending',time:'12:34 PM'},
{id:1045,table:1,customer:'Noah Williams',total:112.20,status:'Completed',time:'12:29 PM'},
{id:1044,table:5,customer:'Ava Martinez',total:74.00,status:'Completed',time:'12:21 PM'}];
let tables=['Occupied','Available','Reserved','Occupied','Cleaning','Available','Occupied','Reserved','Available'];
const bookings=[['Evelyn Carter',4,'1:30 PM','Confirmed'],['Liam Foster',2,'2:00 PM','Confirmed'],['Mia Thompson',6,'2:45 PM','Pending']];
const items=[['Burrata salad',48],['Grilled salmon',39],['House burger',32],['Citrus spritz',26]];
let events=[['New order received','Order #1048','orders'],['Reservation confirmed','Evelyn Carter','calendar'],['Payment completed','Order #1045','revenue'],['Table available','Table 6','table']];
const badge=s=>'<span class="badge '+s.toLowerCase()+'">'+s+'</span>';
const money=n=>'$'+n.toLocaleString('en-US',{maximumFractionDigits:0});
function nav(){ $('#navigation').innerHTML=pages.map(([name,i])=>'<button class="nav-item" data-page="'+name+'" '+(page===name?'aria-current="page"':'')+'>'+icon(i)+name+'</button>').join('') }
function renderKpis(){
 const revenue=series[period].total*(selectedLocation==='Harbor House'?1:.78);
 const average=69.03*(selectedLocation==='Harbor House'?1:.96);
 const data=[['Total revenue',revenue,'revenue','12.8%','vs. previous period','money'],['Total orders',revenue/average,'orders','8.4%','vs. previous period','num'],['Average order value',average,'average','4.1%','vs. previous period','decimal'],['Active tables',tables.filter(s=>s==='Occupied').length,'table','','of '+tables.length+' tables','num'],['Monthly growth',16.2,'analytics','2.3%','vs. last month','percent']];
 $('#kpis').innerHTML=data.map(([label,val,i,trend,note,type])=>'<article class="metric"><div class="metric-label">'+label+'</div><div class="metric-value" data-value="'+val+'" data-type="'+type+'">'+format(val,type)+'</div><div class="metric-note">'+(trend?'<span class="metric-change">+'+trend+'</span> ':'')+note+'</div></article>').join('');
}
function format(n,type){return type==='money'?money(n):type==='decimal'?'$'+n.toFixed(2):type==='percent'?n.toFixed(1)+'%':Math.round(n).toLocaleString('en-US')}
const series={
daily:{labels:['8 AM','9 AM','10 AM','11 AM','12 PM','1 PM','2 PM','3 PM','4 PM'],values:[420,610,850,1220,1780,1610,2110,1870,2370],total:12840,max:2500},
weekly:{labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],values:[7800,8500,8100,10200,12800,14200,11900],total:73500,max:16000},
monthly:{labels:['Week 1','Week 2','Week 3','Week 4'],values:[68400,75200,71800,92100],total:307500,max:100000}};
function chart(animate=true){
 const raw=series[period],factor=selectedLocation==='Harbor House'?1:.78,d={...raw,values:raw.values.map(v=>v*factor)},w=Math.max(290,Math.round($('#chart').clientWidth)),h=220,l=48,r=14,t=12,b=32,iw=w-l-r,ih=h-t-b;
 const pts=d.values.map((v,i)=>[l+iw*i/(d.values.length-1),t+ih*(1-v/d.max)]);
 const line=pts.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ');
 const grid=Array.from({length:5},(_,i)=>{const y=t+ih*i/4,v=d.max*(1-i/4);return '<line class="gridline" x1="'+l+'" y1="'+y+'" x2="'+(w-r)+'" y2="'+y+'"/><text x="'+(l-9)+'" y="'+(y+4)+'" text-anchor="end">'+(v>=1000?'$'+(v/1000).toFixed(v%1000?1:0)+'k':'$'+v)+'</text>'}).join('');
 $('#chart-total').textContent=money(d.total*(selectedLocation==='Harbor House'?1:.78));
 $('#chart').innerHTML='<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+period+' revenue chart">'+grid+'<path class="area" d="'+line+' L'+(w-r)+' '+(t+ih)+' L'+l+' '+(t+ih)+' Z"/><path class="line" d="'+line+'"/>'+pts.map(([x,y],i)=>'<circle class="point" cx="'+x+'" cy="'+y+'" r="3"/><circle class="hit" data-index="'+i+'" cx="'+x+'" cy="'+y+'" r="12" fill="transparent" tabindex="0" aria-label="'+d.labels[i]+' '+money(d.values[i])+'"/>').join('')+d.labels.map((s,i)=>'<text x="'+pts[i][0]+'" y="'+(h-8)+'" text-anchor="middle">'+s+'</text>').join('')+'</svg>';
 $$('.hit').forEach(el=>{const show=()=>{let tip=$('.chart-tip');if(!tip){tip=document.createElement('div');tip.className='chart-tip';$('#chart').append(tip)}const i=+el.dataset.index;tip.textContent=d.labels[i]+' · '+money(d.values[i]);tip.style.left=(pts[i][0]/w*100)+'%';tip.style.top=(pts[i][1]/h*100)+'%'};const hide=()=>$('.chart-tip')?.remove();el.addEventListener('pointerenter',show);el.addEventListener('pointerleave',hide);el.addEventListener('focus',show);el.addEventListener('blur',hide)});
 if(animate&&motion()){const p=$('.chart .line'),len=p.getTotalLength();p.style.strokeDasharray=len;p.style.strokeDashoffset=len;anime({targets:p,strokeDashoffset:[len,0],duration:1050,easing:'easeInOutSine'});}
}
function motion(){return typeof anime==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches}
function tableTile(s,i){return '<button class="table-tile '+s.toLowerCase()+'" data-table="'+i+'" aria-label="Table '+(i+1)+', '+s+'"><span class="table-shape" aria-hidden="true"></span><span class="table-number">T'+String(i+1).padStart(2,'0')+'</span><span class="table-state">'+s+'</span></button>'}
function floor(){ $('#floor-plan').innerHTML=tables.map(tableTile).join('') }
function rows(){let f=$('#status-filter').value;$('#order-rows').innerHTML=orders.filter(o=>f==='All'||o.status===f).map(o=>'<tr><td class="order-id">#'+o.id+'</td><td>Table '+o.table+'</td><td>'+o.customer+'</td><td>$'+o.total.toFixed(2)+'</td><td>'+badge(o.status)+'</td><td>'+o.time+'</td><td><button class="row-action" data-order="'+o.id+'" aria-label="View order '+o.id+'">'+icon('arrow')+'</button></td></tr>').join('')||'<tr><td colspan="7">No matching orders.</td></tr>'}
function supporting(){
 $('#reservations').innerHTML=bookings.map(([n,p,t,s],i)=>'<div class="list-row"><button data-booking="'+i+'"><strong>'+n+'</strong><small>'+p+' guests · '+t+'</small></button>'+badge(s)+'</div>').join('');
 $('#popular').innerHTML=items.map(([n,v])=>'<div class="list-row"><div class="menu-item"><strong>'+n+'</strong><div class="bar-track"><div class="bar-fill" style="width:'+v/48*100+'%"></div></div></div><strong>'+v+'</strong></div>').join('');
 $('#activity').innerHTML=events.map(([n,d,i])=>'<div class="list-row"><span class="activity-icon">'+icon(i)+'</span><div class="activity-text"><strong>'+n+'</strong><small>'+d+'</small></div></div>').join('');
}
function entrance(){if(!motion())return;
 anime({targets:['#sidebar','.topbar'],opacity:[0,1],duration:450,easing:'easeOutQuad'});
 anime({targets:'.metric',translateY:[10,0],opacity:[0,1],delay:anime.stagger(55,{start:180}),duration:500,easing:'easeOutCubic'});
 anime({targets:['.primary-grid','.orders','.secondary-grid'],translateY:[12,0],opacity:[0,1],delay:anime.stagger(85,{start:330}),duration:550,easing:'easeOutCubic'});
 $$('.metric-value').forEach(el=>{const v=+el.dataset.value,obj={n:0};anime({targets:obj,n:v,duration:950,delay:220,easing:'easeOutCubic',update:()=>el.textContent=format(obj.n,el.dataset.type)})});
}
const dialog=$('#dialog'),pop=$('#popover');
function modal(title,html){pop.hidden=true;$('#dialog-title').textContent=title;$('#dialog-body').innerHTML=html;if(!dialog.open)dialog.showModal();if(motion())anime({targets:dialog,opacity:[0,1],scale:[.97,1],duration:200,easing:'easeOutQuad'})}
const mobileNav=matchMedia('(max-width: 900px)'),sidebar=$('#sidebar'),content=$('.content'),menuButton=$('.menu-toggle');
function syncNav(){
 const open=mobileNav.matches&&document.body.classList.contains('nav-open');
 sidebar.inert=mobileNav.matches&&!open;content.inert=open;
 menuButton.setAttribute('aria-expanded',String(open));
 if(!mobileNav.matches){document.body.classList.remove('nav-open');$('#scrim').hidden=true}
}
function closeNav(restore=false){document.body.classList.remove('nav-open');$('#scrim').hidden=true;syncNav();if(restore&&mobileNav.matches)menuButton.focus()}
mobileNav.addEventListener('change',syncNav);syncNav();
function navigate(name){
 if(!pages.some(p=>p[0]===name))return;
 page=name;nav();closeNav();pop.hidden=true;$('#page-title').textContent=name;
 $('#heading').textContent=name==='Overview'?'Operations overview':name;
 $('#intro-text').textContent=name==='Overview'?'Sample restaurant performance at a glance.':'Manage '+name.toLowerCase()+' in your sample workspace.';
 $('#overview-content').hidden=name!=='Overview';$('#detail-content').hidden=name==='Overview';
 if(name!=='Overview')renderDetail();
 if(name==='Overview')chart(false);
 window.scrollTo({top:0,behavior:'instant'});$('#heading').focus({preventScroll:true});
}
function renderDetail(){
 const container=$('#detail-content');
 if(page==='Orders'){container.innerHTML='<h2>Order register</h2><label class="select-wrap compact"><select id="detail-filter" aria-label="Order status"><option>All</option><option>Pending</option><option>Preparing</option><option>Ready</option><option>Completed</option></select></label><div id="detail-list"></div>';$('#detail-filter').onchange=renderOrderDetail;renderOrderDetail();return}
 if(page==='Table Management'){container.innerHTML='<h2>Restaurant floor</h2><div class="floor-plan" id="detail-floor"></div>';$('#detail-floor').innerHTML=tables.map(tableTile).join('');return}
 if(page==='Reservations'){container.innerHTML='<h2>Reservation book</h2>'+bookings.map(([n,p,t,s],i)=>'<div class="list-row"><button data-booking="'+i+'"><strong>'+n+'</strong><small>'+p+' guests · '+t+'</small></button>'+badge(s)+'</div>').join('');return}
 if(page==='Analytics'){container.innerHTML='<h2>Revenue analytics</h2><p>Select a reporting view.</p><div class="segments">'+['daily','weekly','monthly'].map(p=>'<button data-period="'+p+'">'+p+'</button>').join('')+'</div><div id="detail-chart"></div>';updateDetailChart();return}
 const records={'Menu Management':items.map(([n,v])=>[n,v+' sold']),'Inventory':[['Salmon','24 portions'],['Burrata','18 portions'],['Lemons','32 units']],'Customers':bookings.map(([n,p])=>[n,p+' guests']),'Staff':[['Alex Morgan','Workspace admin'],['Jordan Lee','Floor manager'],['Sam Rivera','Service lead']],'Settings':[['Restaurant',selectedLocation],['Reporting period',$('#range').selectedOptions[0].text],['Workspace','Sample workspace']]};
 container.innerHTML='<h2>'+page+'</h2>'+(records[page]||[]).map(([n,v])=>'<div class="list-row"><strong>'+n+'</strong><small>'+v+'</small></div>').join('');
}
function renderOrderDetail(){let f=$('#detail-filter').value;$('#detail-list').innerHTML=orders.filter(o=>f==='All'||o.status===f).map(o=>'<div class="list-row"><button data-order="'+o.id+'"><strong>#'+o.id+' · Table '+o.table+'</strong><small>'+o.customer+' · $'+o.total.toFixed(2)+'</small></button>'+badge(o.status)+'</div>').join('')||'<p>No matching orders.</p>'}
function updateDetailChart(){const svg=$('#chart').innerHTML;$('#detail-chart').innerHTML=svg.replace(/ tabindex="0"/g,'');}
function showOrder(id){const o=orders.find(x=>x.id===+id);if(!o)return;modal('Order #'+o.id,'<p>Table '+o.table+' · '+o.customer+'</p><div class="list-row"><strong>Total</strong>$'+o.total.toFixed(2)+'</div><label>Order status<select id="edit-status">'+['Pending','Preparing','Ready','Completed'].map(s=>'<option '+(s===o.status?'selected':'')+'>'+s+'</option>').join('')+'</select></label><button class="dialog-primary" data-save-order="'+o.id+'">Save status</button>')}
function showTable(i){modal('Table '+(i+1),'<p>Update the table state for this sample service.</p><label>Table status<select id="edit-table">'+['Available','Occupied','Reserved','Cleaning'].map(s=>'<option '+(tables[i]===s?'selected':'')+'>'+s+'</option>').join('')+'</select></label><button class="dialog-primary" data-save-table="'+i+'">Save status</button>')}
function showBooking(i){const [n,p,t,s]=bookings[i];modal('Reservation details','<div class="list-row"><strong>Guest</strong>'+n+'</div><div class="list-row"><strong>Party size</strong>'+p+' guests</div><div class="list-row"><strong>Arrival</strong>'+t+'</div><div class="list-row"><strong>Status</strong>'+badge(s)+'</div>'+(s==='Pending'?'<button class="dialog-primary" data-confirm-booking="'+i+'">Confirm reservation</button>':''))}
function showPop(kind){if(!pop.hidden&&pop.dataset.kind===kind){pop.hidden=true;return}pop.dataset.kind=kind;pop.hidden=false;
 if(kind==='search'){pop.innerHTML='<h2>Search workspace</h2><input id="search-input" placeholder="Search sections or orders" aria-label="Search sections or orders"><div id="search-results"></div>';const update=()=>{const q=$('#search-input').value.toLowerCase();$('#search-results').innerHTML=pages.filter(([n])=>n.toLowerCase().includes(q)).map(([n])=>'<button data-page="'+n+'">'+n+'</button>').join('')+orders.filter(o=>String(o.id).includes(q)&&q.length>0).map(o=>'<button data-order="'+o.id+'">Order #'+o.id+'</button>').join('')};$('#search-input').oninput=update;update();$('#search-input').focus()}
 else if(kind==='notifications'){pop.innerHTML='<h2>Notifications</h2>'+events.map(([n,d],i)=>'<button data-notice="'+i+'"><strong>'+n+'</strong><br><small>'+d+'</small></button>').join('')}
 if(motion())anime({targets:pop,opacity:[0,1],translateY:[-5,0],duration:180,easing:'easeOutQuad'});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,[data-action]');if(!b){if(!e.target.closest('#popover'))pop.hidden=true;return}
 const d=b.dataset;
 if(d.page){navigate(d.page);return}
 if(d.period){setPeriod(d.period);return}
 if(d.table!==undefined){showTable(+d.table);return}
 if(d.order){showOrder(d.order);return}
 if(d.booking!==undefined){showBooking(+d.booking);return}
 if(d.saveOrder){
  orders.find(o=>o.id===+d.saveOrder).status=$('#edit-status').value;rows();
  if(page==='Orders')renderDetail();
  dialog.close();
  (page==='Orders'?$('#detail-list'):$('#order-rows')).querySelector('[data-order="'+d.saveOrder+'"]')?.focus();return;
 }
 if(d.saveTable!==undefined){
  const i=+d.saveTable;tables[i]=$('#edit-table').value;floor();renderKpis();
  if(page==='Table Management')renderDetail();
  dialog.close();
  (page==='Table Management'?$('#detail-floor'):$('#floor-plan')).querySelector('[data-table="'+i+'"]')?.focus();return;
 }
 if(d.confirmBooking!==undefined){
  bookings[+d.confirmBooking][3]='Confirmed';supporting();if(page==='Reservations')renderDetail();
  dialog.close();(page==='Reservations'?$('#detail-content'):$('#reservations')).querySelector('[data-booking="'+d.confirmBooking+'"]')?.focus();return;
 }
 if(d.notice!==undefined){const [n,v]=events[+d.notice];modal(n,'<p>'+v+'</p>');return}
 if(d.action==='menu'){document.body.classList.add('nav-open');$('#scrim').hidden=false;syncNav();sidebar.querySelector('.nav-item[aria-current=page]')?.focus();return}
 if(d.action==='close-menu'){closeNav(true);return}
 if(d.action==='close'){dialog.close();return}
 if(d.action==='profile'){modal('Workspace profile','<div class="list-row"><strong>Alex Morgan</strong>Workspace admin</div><p>'+selectedLocation+'</p>');return}
 if(d.action==='search'||d.action==='notifications'){showPop(d.action);return}
 if(!b.closest('#popover'))pop.hidden=true;
});
$('#scrim').onclick=()=>closeNav(true);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){pop.hidden=true;if(document.body.classList.contains('nav-open'))closeNav(true)}
 if(e.key==='Tab'&&mobileNav.matches&&document.body.classList.contains('nav-open')){
  const items=[...sidebar.querySelectorAll('a,button,select,input')].filter(el=>!el.disabled);
  if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1).focus()}
  else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0].focus()}
 }
});
$('#status-filter').onchange=rows;
function setPeriod(value){
 period=value;$('#range').value=({daily:'today',weekly:'week',monthly:'month'})[value];
 $$('[data-period]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.period===period)));
 renderKpis();chart();if(page==='Analytics')updateDetailChart();
}
function refresh(){
 selectedLocation=$('#location').value;$('.workspace strong').textContent=selectedLocation;
 setPeriod(({today:'daily',week:'weekly',month:'monthly'})[$('#range').value]);
 if(page!=='Overview')renderDetail();
}
$('#location').onchange=refresh;$('#range').onchange=refresh;
$('.brand').onclick=e=>{e.preventDefault();navigate('Overview')};
hydrate();nav();renderKpis();floor();rows();supporting();chart();entrance();
const demo=new URLSearchParams(location.search).get('demo')==='1';
if(demo&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.body.classList.add('demo');
 const initialTables=[...tables],initialOrders=orders.map(o=>({...o}));let timers=[];
 function resetDemo(){tables=[...initialTables];orders=initialOrders.map(o=>({...o}));events=events.filter(x=>x[1]!=='Order #1049');floor();rows();supporting();setPeriod('daily');$$('.demo-highlight').forEach(x=>x.classList.remove('demo-highlight'))}
 function run(){resetDemo();timers.push(setTimeout(()=>{orders.unshift({id:1049,table:3,customer:'Walk-in guest',total:92.40,status:'Pending',time:'12:45 PM'});rows();$('#order-rows tr').classList.add('demo-highlight');events.unshift(['New order received','Order #1049','orders']);supporting()},4200));
 timers.push(setTimeout(()=>{tables[4]='Available';floor();$('[data-table="4"]').classList.add('demo-highlight')},7000));
 timers.push(setTimeout(()=>setPeriod('weekly'),9200));
 timers.push(setTimeout(()=>{if(motion())anime({targets:'.shell',opacity:[1,0],duration:350,easing:'easeInQuad'})},12500));
 timers.push(setTimeout(()=>{if(motion())anime.remove('.shell');$('.shell').style.opacity=1;events=[['New order received','Order #1048','orders'],['Reservation confirmed','Evelyn Carter','calendar'],['Payment completed','Order #1045','revenue'],['Table available','Table 6','table']];run();entrance();chart()},12900))}
 run();
}

let resizeTimer; window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>chart(false),120)});


