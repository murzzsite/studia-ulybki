const LEAD_ENDPOINT = 'https://lead-relay.leestygpt.workers.dev/lead/YGCG535HZQ';
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const safe = f => { try { f(); } catch (e) { console.error(e); } };

  safe(() => { // зубная формула (нумерация FDI)
    const arch = $('#arch'), mid = $('#archMid'); let tooth = '';
    const up = [18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28], low = [48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38];
    [up, low].forEach((row, j) => row.forEach((n, i) => {
      const a = Math.PI * (1 - (i + .5) / 16), b = document.createElement('button');
      const y = j ? 56 + Math.sin(a) * 39 : 44 - Math.sin(a) * 39;
      b.type = 'button'; b.style.left = (50 + Math.cos(a) * 45) + '%'; b.style.top = y + '%';
      b.style.setProperty('--r', ((j ? -1 : 1) * Math.cos(a) * 70) + 'deg');
      b.setAttribute('aria-label', 'Зуб ' + n); b.setAttribute('aria-pressed', 'false');
      b.onclick = () => {
        const was = b.getAttribute('aria-pressed') === 'true';
        $$('button', arch).forEach(x => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', String(!was)); tooth = was ? '' : n;
        mid.textContent = was ? 'зуб не выбран' : 'зуб ' + n + (j ? ', нижний' : ', верхний');
      };
      arch.append(b);
    }));
    const chips = $$('#chips button');
    chips.forEach(c => { c.setAttribute('aria-pressed', 'false'); c.onclick = () => c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true')); });
    $('#take').onclick = () => {
      const w = chips.filter(c => c.getAttribute('aria-pressed') === 'true').map(c => c.textContent);
      const parts = []; if (tooth) parts.push('Зуб ' + tooth); if (w.length) parts.push(w.join(', '));
      if (parts.length) $('#comment').value = parts.join(': ');
      $('#form').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    };
  });

  safe(() => { // скролл-сцена
    const sec = $('#depth'), stage = $('#stage'), items = $$('.st'), prog = $('#prog');
    if (reduce || innerHeight < 560) { stage.dataset.step = 1; return; }
    sec.classList.add('pinned');
    let tick = false, last = -1;
    const upd = () => {
      tick = false;
      const r = sec.getBoundingClientRect(), p = Math.min(1, Math.max(0, (60 - r.top) / (r.height - innerHeight + 60)));
      prog.style.scale = p + ' 1';
      const i = Math.min(items.length - 1, Math.floor(p * items.length));
      if (i !== last) { last = i; stage.dataset.step = i; items.forEach((x, k) => x.classList.toggle('on', k === i)); }
    };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener('resize', upd); upd();
  });

  $$('[data-svc]').forEach(a => a.addEventListener('click', () => { $('#svc').value = a.dataset.svc; }));
  safe(() => { const b = $$('#qs input'); b.forEach(x => x.onchange = () => { $('#qn').textContent = b.filter(i => i.checked).length; }); });

  const form = $('#leadForm');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]'), msg = $('#msg');
    const p = Object.fromEntries(new FormData(form));
    if (p._gotcha) return;
    if (!p.name.trim() || p.contact.replace(/\D/g, '').length < 6) { msg.textContent = 'Укажите имя и телефон.'; return; }
    if (!form.consent.checked) { msg.textContent = 'Отметьте согласие на обработку персональных данных.'; return; }
    const body = { name: p.name, phone: p.contact, contact: p.contact, service: p.service, comment: 'Услуга: ' + p.service + (p.comment ? '. ' + p.comment : '') };
    btn.disabled = true; msg.textContent = 'Отправляем...';
    const c = new AbortController(), t = setTimeout(() => c.abort(), 8000);
    try {
      const r = await fetch(LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: c.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      msg.textContent = 'Заявка отправлена. Администратор свяжется с вами.'; form.reset();
    } catch (err) {
      msg.textContent = 'Заявка не ушла. Позвоните, пожалуйста: +7 (8442) 20-60-41.';
    } finally { clearTimeout(t); btn.disabled = false; }
  });
})();
