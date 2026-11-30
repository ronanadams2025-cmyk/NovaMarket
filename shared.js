tailwind.config={theme:{extend:{colors:{pageBg:'#f5f7fb',sb:'#0f192d',sbA:'#243454',accent:'#2b64f6',accentH:'#1d4ed8',hero:'#1e3b70',bd:'#e2e8f0'}}}};
const NAV=[['index','Главная','🏠'],['catalog','Каталог','▦'],['cart','Корзина','🛒'],['checkout','Оформление','✓'],['account','Личный кабинет','👤'],['preferences','Предпочтения','⚙'],['auth','Авторизация','⇥'],['admin','Админ-панель','📊']];
const DEF={cart:[{id:1,qty:1}],fav:[1,3,4],bonuses:2450,
user:{name:'Алексей Смирнов',email:'alexey.smirnov@technomarket.ru',phone:'+7 (999) 452-18-90',address:'г. Москва, ул. Тверская, д. 18, кв. 42'},
products:[
{id:1,name:'Беспроводные наушники Studio ANC',cat:'Аудио',price:14990,desc:'Шумоподавление, до 40 ч работы.',e:'🎧',pop:1},
{id:2,name:'Умная колонка Sphere Mini',cat:'Умный дом',price:6490,desc:'Голосовой ассистент, звук 360°.',e:'🔊',pop:1},
{id:3,name:'Ультрабук AirBook Pro 14',cat:'Ноутбуки',price:89990,desc:'Дисплей 120 Гц, 16 ГБ, SSD 512 ГБ.',e:'💻'},
{id:4,name:'Смарт-часы Chrono S8',cat:'Часы',price:19990,desc:'OLED, пульс, сон, защита 5 ATM.',e:'⌚'},
{id:5,name:'Настольная лампа Halo Warm',cat:'Дом',price:4290,desc:'Тёплый свет без мерцания.',e:'💡',pop:1},
{id:6,name:'Коврик для йоги EcoGrip',cat:'Спорт',price:3190,desc:'Натуральный каучук, с ремнём.',e:'🧘',pop:1},
{id:7,name:'Кроссовки Urban Runner',cat:'Спорт',price:8990,desc:'Лёгкая подошва, замша и сетка.',e:'👟'},
{id:8,name:'Книги «Дизайн и код»',cat:'Дом',price:3890,desc:'Подарочное издание из 3 томов.',e:'📚'}],
orders:[
{id:'TM-8492',date:'26 нояб. 2026',items:'Ультрабук AirBook Pro 14',total:89990,status:'Доставлен',who:'Алексей Смирнов'},
{id:'TM-8451',date:'14 нояб. 2026',items:'Умная колонка Sphere Mini, Лампа Halo Warm',total:10780,status:'В пути',who:'Алексей Смирнов'},
{id:'TM-8390',date:'02 нояб. 2026',items:'Смарт-часы Chrono S8',total:19990,status:'Доставлен',who:'Мария Иванова'},
{id:'TM-8344',date:'25 окт. 2026',items:'Коврик для йоги EcoGrip (2 шт.)',total:6380,status:'В обработке',who:'Дмитрий Козлов'}],
interests:[['Беспроводное аудио',84],['Умный дом',78],['Ноутбуки',92],['Носимая электроника',68],['Минималистичный интерьер',75],['Фитнес',88],['Книги по дизайну',64],['Портативная акустика',72],['Эргономика',86],['Эко-материалы',61],['Спортивная обувь',74],['Новинки',90]],
prefs:{push:1,smart:1,price:1,digest:0}};
let S;try{S=JSON.parse(localStorage.getItem('tm'))||DEF}catch(e){S=DEF}
const save=()=>{try{localStorage.setItem('tm',JSON.stringify(S))}catch(e){}};
const $=id=>document.getElementById(id);
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' ₽';
const prod=id=>S.products.find(p=>p.id==id);
const count=()=>S.cart.reduce((s,i)=>s+i.qty,0);
const sub=()=>S.cart.reduce((s,i)=>s+prod(i.id).price*i.qty,0);
const disc=()=>sub()>10000?Math.round(sub()*.05):0;
const card='bg-white border border-bd rounded-2xl';
const btn='bg-accent hover:bg-accentH text-white font-semibold text-sm rounded-xl transition';
const inp='w-full border border-bd rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent';
function toast(m){const t=document.createElement('div');t.className='fixed bottom-5 right-5 z-50 bg-sb text-white px-4 py-3 rounded-xl shadow-lg text-sm';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2500)}
function addToCart(id){const i=S.cart.find(c=>c.id==id);i?i.qty++:S.cart.push({id,qty:1});save();toast('Добавлено в корзину');shell.badge()}
function productCard(p){return `<div class="${card} p-3.5 flex flex-col justify-between hover:shadow-md transition">
<div><div class="rounded-xl h-36 flex items-center justify-center text-6xl relative" style="background:radial-gradient(circle at 35% 30%,#e5e0d9,#dcd6ce 65%,#cfc7bd)">${p.e}<span class="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-white/80 text-[11px] text-slate-700">${p.cat}</span></div>
<h3 class="text-sm font-semibold mt-3">${p.name}</h3><p class="text-xs text-slate-500 mt-1">${p.desc}</p></div>
<div class="mt-4"><div class="flex justify-between mb-3"><b>${fmt(p.price)}</b><span class="text-[11px] text-emerald-600">В наличии</span></div>
<button onclick="addToCart(${p.id})" class="w-full py-2.5 ${btn}">В корзину</button></div></div>`}
// Общий каркас: боковое меню + шапка. mount(страница, функция_рендера)
const shell={badge(){const b=$('cb');if(b){b.textContent=count();b.classList.toggle('hidden',!count())}}};
function mount(page,fn){
document.body.className='bg-pageBg text-slate-900 min-h-screen';document.body.style.fontFamily='Inter,system-ui,sans-serif';
const cur=NAV.find(n=>n[0]==page);
document.body.innerHTML=`<aside class="fixed inset-y-0 left-0 w-60 bg-sb text-white p-4 hidden lg:flex flex-col">
<a href="index.html" class="flex items-center gap-3 p-2 mb-4"><span class="w-9 h-9 rounded-xl bg-accent flex items-center justify-center">⚡</span><b class="text-lg">TechnoMarket</b></a>
<nav class="space-y-1.5">${NAV.map(n=>`<a href="${n[0]}.html" class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm ${n[0]==page?'bg-sbA font-medium':'text-slate-400 hover:text-white hover:bg-sbA/40'}"><span class="w-5 text-center">${n[2]}</span>${n[1]}${n[0]=='cart'?'<span id="cb" class="ml-auto bg-accent text-[11px] font-bold px-2 rounded-full"></span>':''}</a>`).join('')}</nav></aside>
<div class="lg:pl-60"><nav class="lg:hidden bg-sb text-white flex gap-1 overflow-x-auto p-2 text-xs">${NAV.map(n=>`<a href="${n[0]}.html" class="px-3 py-2 rounded-lg whitespace-nowrap ${n[0]==page?'bg-sbA':''}">${n[1]}</a>`).join('')}</nav>
<header class="px-4 sm:px-8 pt-4 flex items-center justify-between text-sm"><span class="font-medium">${cur[1]}</span>
<form action="catalog.html"><input name="q" placeholder="Поиск товаров..." class="bg-white border border-bd rounded-xl px-3.5 py-2 text-sm w-56 focus:outline-none focus:border-accent"></form></header>
<main id="m" class="px-4 sm:px-8 py-4 max-w-[1400px] mx-auto"></main></div>`;
window.rerender=()=>{$('m').innerHTML=fn();shell.badge()};rerender()}
