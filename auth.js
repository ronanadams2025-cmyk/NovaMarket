mount('auth',()=>`<div class="min-h-[70vh] flex items-center justify-center"><form onsubmit="event.preventDefault();S.user.email=this.email.value;S.user.name=this.email.value.split('@')[0].replace(/[._]/g,' ');save();location.href='account.html'" class="${card} p-10 w-full max-w-md space-y-4">
<div class="text-center"><h2 class="text-xl font-bold">Вход в аккаунт</h2><p class="text-xs text-slate-500 mt-1">Доступ к бонусам и заказам TechnoMarket</p></div>
<label class="block text-xs font-medium text-slate-600">Email<input name="email" type="email" required value="${S.user.email}" class="${inp} mt-1.5"></label>
<label class="block text-xs font-medium text-slate-600">Пароль<input type="password" required placeholder="Введите пароль" class="${inp} mt-1.5"></label>
<button class="w-full py-3.5 ${btn}">Войти</button></form></div>`)
