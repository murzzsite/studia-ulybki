/* Плашка-уведомление: запоминает выбор. Имена без слова cookie, иначе блокировщики прячут. */
(function () {
  var KEY = 'analytics-consent-v1';
  var chosen;
  try { chosen = localStorage.getItem(KEY); } catch (e) {}
  function startAnalytics() {
    if (window.ym) return;
    (function (m,e,t,r,i,k,a) {
      m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
      m[i].l=1*new Date();
      k=e.createElement(t); a=e.getElementsByTagName(t)[0]; k.async=1; k.src=r;
      a.parentNode.insertBefore(k,a);
    })(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=115134045','ym');
    ym(115134045,'init',{ssr:true,webvisor:false,clickmap:false,ecommerce:'dataLayer',referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});
  }
  if (chosen === 'yes') startAnalytics();
  if (chosen === 'yes' || chosen === 'no') return;
  var me = document.currentScript || {};
  var ds = me.dataset || {};
  var ink = ds.ink || '#1c2a36', accent = ds.accent || '#1d78b0', onAccent = ds.onAccent || '#ffffff';
  var css = '.sb-info{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:0 auto;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:12px 16px;background:#fff;color:' + ink + ';border:1px solid rgba(0,0,0,.14);border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,.14);font:400 14px/1.45 system-ui,-apple-system,"Segoe UI",Arial,sans-serif}' +
    '.sb-info p{margin:0;flex:1 1 240px}.sb-info a{color:inherit;text-decoration:underline}' +
    '.sb-info button{flex:none;min-height:40px;padding:0 18px;border:0;border-radius:10px;background:' + accent + ';color:' + onAccent + ';font:600 14px system-ui,-apple-system,"Segoe UI",Arial,sans-serif;cursor:pointer}' +
    '.sb-info button:focus-visible{outline:2px solid ' + ink + ';outline-offset:2px}';
  function show() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var box = document.createElement('div'); box.className = 'sb-info'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'Уведомление для посетителей');
    var p = document.createElement('p');
    p.appendChild(document.createTextNode('Для работы сайта используются cookie и локальное хранилище. С вашего разрешения подключается Яндекс Метрика для анализа посещений. '));
    var a = document.createElement('a'); a.href = 'privacy.html'; a.textContent = 'Подробнее'; p.appendChild(a);
    var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Разрешить аналитику';
    b.addEventListener('click', function () { try { localStorage.setItem(KEY, 'yes'); } catch (e) {} box.remove(); startAnalytics(); });
    var decline = document.createElement('button'); decline.type = 'button'; decline.textContent = 'Только необходимые';
    decline.addEventListener('click', function () { try { localStorage.setItem(KEY, 'no'); } catch (e) {} box.remove(); });
    box.appendChild(p); box.appendChild(b); box.appendChild(decline); document.body.appendChild(box);
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
