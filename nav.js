(function(){
'use strict';
const pages=[
{id:'index',label:'Home',group:'overview',icon:'🏠'},
{id:'unit1',label:'Chemistry of Life',group:'units',dot:'#3b82f6',weight:'8-11%'},
{id:'unit2',label:'Cell Structure & Function',group:'units',dot:'#22c55e',weight:'10-13%'},
{id:'unit3',label:'Cellular Energetics',group:'units',dot:'#fbbf24',weight:'12-16%'},
{id:'unit4',label:'Cell Communication & Cycle',group:'units',dot:'#a78bfa',weight:'10-15%'},
{id:'unit5',label:'Heredity',group:'units',dot:'#3b82f6',weight:'8-11%'},
{id:'unit6',label:'Gene Expression & Regulation',group:'units',dot:'#f472b6',weight:'12-16%'},
{id:'unit7',label:'Natural Selection',group:'units',dot:'#fbbf24',weight:'13-20%'},
{id:'unit8',label:'Ecology',group:'units',dot:'#22c55e',weight:'10-15%'},
{id:'vocab',label:'Vocabulary',group:'resources',icon:'📖'},
{id:'formulas',label:'Formulas & Cheat Sheet',group:'resources',icon:'🧮'},
{id:'tools',label:'Interactive Calculators',group:'resources',icon:'🛠️'},
{id:'labs',label:'Lab Investigations',group:'resources',icon:'🔬'},
{id:'practice',label:'Practice FRQs & Tips',group:'resources',icon:'🎯'},
];
const groups={overview:'Overview',units:'Units',resources:'Resources'};
const current=location.pathname.split('/').pop().replace('.html','')||'index';

function build(){
const sb=document.getElementById('sidebar');
if(!sb)return;
let html=`<div class="sidebar-header"><div class="logo-icon">🧬</div><h1>AP Bio <span>Mastery</span></h1></div><nav class="sidebar-nav">`;
let cg='';
pages.forEach(p=>{
if(p.group!==cg){cg=p.group;html+=`<div class="nav-group-label">${groups[cg]}</div>`;}
const active=(p.id===current||p.id+'.html'===current)?'active':'';
const href=p.id==='index'?'index.html':p.id+'.html';
let ind=p.dot?`<span class="dot" style="background:${p.dot}"></span>`:`<span style="font-size:0.9rem">${p.icon}</span>`;
let w=p.weight?`<span class="weight">${p.weight}</span>`:'';
html+=`<a class="nav-item ${active}" href="${href}">${ind}<span>${p.label}</span>${w}</a>`;
});
html+=`</nav><div class="sidebar-footer"><div class="progress-text"><span>Study Progress</span><span id="pp">0%</span></div><div class="progress-bar-container"><div class="progress-bar-fill" id="pf"></div></div></div>`;
sb.innerHTML=html;
track();
}

function track(){
let v=JSON.parse(localStorage.getItem('apbio-v')||'[]');
if(!v.includes(current)){v.push(current);localStorage.setItem('apbio-v',JSON.stringify(v));}
const pct=Math.round(v.length/pages.length*100);
const f=document.getElementById('pf'),t=document.getElementById('pp');
if(f)f.style.width=pct+'%';
if(t)t.textContent=pct+'%';
}

const btn=document.getElementById('menu-toggle');
if(btn){btn.addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));}
build();
})();
