// ฐานข้อมูลจำลองด้วย localStorage (ข้อมูลอยู่ในเบราว์เซอร์)
const $=s=>document.querySelector(s);
const DB={get(k,d){try{const v=localStorage.getItem('cp_'+k);return v?JSON.parse(v):d}catch{return d}},set(k,v){localStorage.setItem('cp_'+k,JSON.stringify(v))}};
const MENU=[
 {id:'ssd',name:'SSD 512GB NVMe',price:1290,e:'💾',desc:'เร็วแรง บูตไว โหลดเกมในพริบตา',use:{ssd:1}},
 {id:'ram',name:'RAM DDR4 16GB',price:1490,e:'🧠',desc:'บัส 3200MHz เพิ่มความลื่นไหลให้เครื่อง',use:{ram:1}},
 {id:'mouse',name:'เมาส์ไร้สาย',price:390,e:'🖱️',desc:'เซนเซอร์แม่นยำ ใช้งานได้นานหลายเดือน',use:{mouse:1}},
 {id:'kb',name:'คีย์บอร์ดเมคานิคอล',price:1190,e:'⌨️',desc:'สวิตช์ฟีลดี มีไฟ RGB',use:{kb:1}},
 {id:'headset',name:'หูฟังเกมมิ่ง',price:890,e:'🎧',desc:'เสียงรอบทิศทาง ไมค์ชัด',use:{headset:1}},
 {id:'monitor',name:'จอมอนิเตอร์ 24" 75Hz',price:3290,e:'🖥️',desc:'IPS ภาพคมชัด ถนอมสายตา',use:{monitor:1}}
];
const INIT_STOCK=[
 {id:'ssd',name:'SSD 512GB NVMe',unit:'ชิ้น',qty:25,min:5,cost:950},
 {id:'ram',name:'RAM DDR4 16GB',unit:'ชิ้น',qty:30,min:6,cost:1100},
 {id:'mouse',name:'เมาส์ไร้สาย',unit:'ตัว',qty:40,min:10,cost:220},
 {id:'kb',name:'คีย์บอร์ดเมคานิคอล',unit:'ตัว',qty:20,min:5,cost:800},
 {id:'headset',name:'หูฟังเกมมิ่ง',unit:'ชิ้น',qty:25,min:6,cost:550},
 {id:'monitor',name:'จอมอนิเตอร์ 24" 75Hz',unit:'เครื่อง',qty:12,min:3,cost:2500}
];
if(!DB.get('stock'))DB.set('stock',INIT_STOCK);
const AVATARS=['💻','🖥️','⌨️','🖱️','🎮','🤖'];
const session=()=>DB.get('session',null);
const monthKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const thMonth=k=>new Date(k+'-01T00:00:00').toLocaleDateString('th-TH',{year:'numeric',month:'long'});
const fmt=n=>Number(n).toLocaleString('th-TH');
const LOGO=`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#4f46e5" stroke="#22d3ee" stroke-width="4"/><rect x="22" y="26" width="56" height="38" rx="5" fill="#fff"/><rect x="28" y="32" width="44" height="26" rx="2" fill="#111827"/><path d="M36 40l7 5-7 5" stroke="#22d3ee" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 52h13" stroke="#22d3ee" stroke-width="3" stroke-linecap="round"/><rect x="44" y="64" width="12" height="7" fill="#fff"/><rect x="34" y="71" width="32" height="5" rx="2.5" fill="#fff"/></svg>`;
function header(active){
 const u=session(),pages=[['index.html','สินค้า'],['order.html','สั่งซื้อ/รับของ'],['member.html','สมาชิก'],['inventory.html','คลังสินค้า'],['report.html','รายงาน']];
 document.body.insertAdjacentHTML('afterbegin',`<header><a class="brand" href="index.html">${LOGO}<span>เทคฮับ คอมพิวเตอร์</span></a>
 <nav>${pages.map(p=>`<a href="${p[0]}" class="${p[0]==active?'on':''}">${p[1]}</a>`).join('')}</nav>
 <div class="user">${u?`<span class="av">${u.avatar}</span><span>${u.name}</span><button class="btn sm" onclick="logout()">ออกจากระบบ</button>`:`<a class="btn sm" href="member.html">เข้าสู่ระบบ</a>`}</div></header>`);
}
function logout(){DB.set('session',null);location.href='index.html'}
function needManager(){
 if(sessionStorage.getItem('mgr'))return true;
 const m=document.querySelector('main');if(m)m.style.display='none';
 document.body.insertAdjacentHTML('beforeend',`<main><div class="card" style="max-width:380px;margin:auto"><h2>🔒 สำหรับผู้จัดการร้าน</h2><form id="mf"><input id="mp" type="password" inputmode="numeric" placeholder="รหัสผู้จัดการ" required autofocus><button class="btn red">เข้าสู่ระบบผู้จัดการ</button></form><div id="me"></div></div></main>`);
 $('#mf').onsubmit=e=>{e.preventDefault();if($('#mp').value===getPin()){sessionStorage.setItem('mgr','1');location.reload()}else $('#me').innerHTML='<div class="msg err">รหัสไม่ถูกต้อง ลองอีกครั้ง</div>'};
 return false;
}
function mgrBar(){
 $('main').insertAdjacentHTML('afterbegin',`<div class="card noprint" style="margin-bottom:1rem"><div class="row"><b>โหมดผู้จัดการ</b><span><button class="btn sm" onclick="$('#pf').style.display=$('#pf').style.display=='grid'?'none':'grid'">เปลี่ยนรหัส</button> <button class="btn sm gray" onclick="sessionStorage.removeItem('mgr');location.reload()">ออกจากโหมดผู้จัดการ</button></span></div>
 <form id="pf" style="display:none"><input id="po" type="password" placeholder="รหัสเดิม" required><input id="pn" type="password" inputmode="numeric" placeholder="รหัสใหม่ (อย่างน้อย 4 ตัว)" minlength="4" required><input id="pc" type="password" placeholder="ยืนยันรหัสใหม่" required><button class="btn red">บันทึกรหัสใหม่</button><div id="pm"></div></form></div>`);
 $('#pf').onsubmit=e=>{e.preventDefault();const say=(t,x)=>$('#pm').innerHTML=`<div class="msg ${x?'err':''}">${t}</div>`;
  if($('#po').value!==getPin())return say('รหัสเดิมไม่ถูกต้อง',1);
  if($('#pn').value.length<4)return say('รหัสใหม่ต้องมีอย่างน้อย 4 ตัว',1);
  if($('#pn').value!==$('#pc').value)return say('ยืนยันรหัสไม่ตรงกัน',1);
  DB.set('pin',$('#pn').value);e.target.reset();say('เปลี่ยนรหัสเรียบร้อย')};
}
