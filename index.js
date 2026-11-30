mount('index',()=>`<div class="space-y-6">
<section class="bg-hero text-white rounded-2xl p-8"><span class="text-xs bg-white/10 px-3 py-1 rounded-full">Новая коллекция 2026</span>
<h1 class="text-3xl font-bold mt-3">Технологии и эстетика для вашего дома</h1>
<p class="text-blue-100/85 mt-3">Скидка до 20% при первом заказе.</p>
<a href="catalog.html" class="inline-block mt-5 bg-white text-hero font-semibold text-sm px-6 py-3 rounded-xl">Перейти в каталог →</a></section>
<section class="grid grid-cols-2 lg:grid-cols-4 gap-4">${[['⚡','Экспресс-доставка','За 2 часа по городу'],['🛡','Гарантия 2 года','Официальный сервис'],['💰','Кэшбэк до 5%','Бонусами на счёт'],['✨','Умный подбор','По вашим интересам']].map(x=>`<div class="${card} p-4 flex items-center gap-3"><span class="text-xl">${x[0]}</span><div><h3 class="text-sm font-semibold">${x[1]}</h3><p class="text-xs text-slate-500">${x[2]}</p></div></div>`).join('')}</section>
<section><h2 class="text-lg font-bold mb-4">Популярные товары</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">${S.products.filter(p=>p.pop).slice(0,4).map(productCard).join('')}</div></section></div>`)
