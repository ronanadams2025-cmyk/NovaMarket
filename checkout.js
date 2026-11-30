function submitOrder(e){e.preventDefault();if(!S.cart.length)return toast('Корзина пуста');const f=e.target,t=sub()-disc();
Object.assign(S.user,{name:f.name.value,email:f.email.value,phone:f.phone.value,address:f.address.value});
S.orders.unshift({id:'TM-'+Math.floor(8500+Math.random()*1400),date:'30 нояб. 2026',items:S.cart.map(i=>prod(i.id).name+(i.qty>1?' ('+i.qty+' шт.)':'')).join(', '),total:t,status:'В обработке',who:S.user.name});
S.bonuses+=Math.round(t*.03);S.cart=[];save();location.href='account.html'}
mount('checkout',()=>`<div class="grid lg:grid-cols-3 gap-6 items-start"><form onsubmit="submitOrder(event)" class="lg:col-span-2 ${card} p-8 space-y-4"><h2 class="text-lg font-bold">Оформление заказа</h2>
${[['name','ФИО получателя','text',S.user.name],['email','Email','email',S.user.email],['phone','Телефон','tel',S.user.phone],['address','Адрес доставки','text',S.user.address]].map(x=>`<label class="block text-xs font-medium text-slate-600">${x[1]}<input name="${x[0]}" type="${x[2]}" required value="${x[3]}" class="${inp} mt-1.5"></label>`).join('')}
<label class="block text-xs font-medium text-slate-600">Способ оплаты<select class="${inp} mt-1.5"><option>Банковской картой онлайн</option><option>СБП по QR-коду</option><option>При получении курьеру</option></select></label>
<button class="w-full py-3.5 ${btn}">Подтвердить и оплатить ${fmt(sub()-disc())}</button></form>
<div class="${card} p-6 space-y-3"><h3 class="font-bold">Состав заказа</h3>${S.cart.map(i=>{const p=prod(i.id);return `<div class="flex gap-3 items-center"><span class="text-3xl">${p.e}</span><div class="text-xs"><b>${p.name}</b><p class="text-slate-500">${i.qty} шт. × ${fmt(p.price)}</p></div></div>`}).join('')||'<p class="text-xs text-slate-500">Корзина пуста</p>'}
<div class="pt-3 border-t border-slate-100 flex justify-between font-bold"><span>Итого</span><span>${fmt(sub()-disc())}</span></div></div></div>`)
