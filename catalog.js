const cats=['Все','Аудио','Умный дом','Ноутбуки','Часы','Спорт','Дом'];
let cat='Все',sort='',q=(new URLSearchParams(location.search).get('q')||'').toLowerCase();
mount('catalog',()=>{let l=S.products.filter(p=>(cat=='Все'||p.cat==cat)&&(!q||(p.name+p.desc+p.cat).toLowerCase().includes(q)));
if(sort)l=[...l].sort((a,b)=>sort=='a'?a.price-b.price:b.price-a.price);
return `<div class="space-y-6"><div class="${card} p-4 flex flex-wrap gap-2 items-center justify-between"><div class="flex gap-1.5 overflow-x-auto">${cats.map(c=>`<button onclick="cat='${c}';rerender()" class="px-3.5 py-2 rounded-xl text-sm whitespace-nowrap ${c==cat?'bg-accent text-white':'bg-pageBg text-slate-600'}">${c}</button>`).join('')}</div>
<select onchange="sort=this.value;rerender()" class="border border-bd rounded-xl px-3 py-2 text-sm"><option value="">По умолчанию</option><option value="a" ${sort=='a'?'selected':''}>Цена ↑</option><option value="d" ${sort=='d'?'selected':''}>Цена ↓</option></select></div>
${l.length?`<div class="grid grid-cols-2 lg:grid-cols-4 gap-5">${l.map(productCard).join('')}</div>`:'<p class="text-center text-slate-500 py-12">Ничего не найдено</p>'}</div>`})
