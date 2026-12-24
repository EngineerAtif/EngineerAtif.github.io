(() => {
    const $ = (s) => document.querySelector(s);
    const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
    const paragraphs = (box, text) => box.replaceChildren(...text.split('\n\n').map((t) => el('p', { textContent: t })));

    // Phone menu
    const nav = $('#site-nav'), menu = $('.menu-btn');
    const setMenu = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
    menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

    // Projects
    const groups = { 'All work': null, SolidWorks: /solidworks/i, Blender: /blender/i, '3D printing': /3d print/i, Simulation: /fea|cfd|simulation/i };
    const grid = $('#projects-grid'), filters = $('#filters');
    const firstPart = (t) => t.split('\n\n')[0];
    function show(name) {
        const list = getProjects().filter((p) => !groups[name] || p.tags.some((t) => groups[name].test(t)));
        grid.classList.toggle('all', !groups[name]);
        grid.replaceChildren(...list.map((p, i) => {
            const card = el('button', { type: 'button', className: 'card' },
                el('span', { className: 'shot' }, el('img', { src: p.images[0], alt: '', loading: i < 3 ? 'eager' : 'lazy' })),
                el('span', {}, el('h3', { textContent: p.title }), el('p', { textContent: firstPart(p.description) }), el('span', { className: 'tools', textContent: p.tags.slice(0, 3).join(', ') })));
            card.addEventListener('click', () => openCase(p));
            return card;
        }));
        filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.textContent === name));
    }
    Object.keys(groups).forEach((g) => { const b = el('button', { type: 'button', textContent: g }); b.addEventListener('click', () => show(g)); filters.append(b); });
    show('All work');

    // Project window
    const dlg = $('#case'), big = $('#case-img'), thumbs = $('#case-thumbs');
    let shots = [], at = 0;
    function pick(i) {
        at = (i + shots.length) % shots.length;
        big.src = shots[at]; big.alt = `${$('#case-title').textContent}, picture ${at + 1} of ${shots.length}`;
        [...thumbs.children].forEach((t, k) => t.setAttribute('aria-current', k === at));
    }
    function openCase(p) {
        shots = p.images;
        $('#case-title').textContent = p.title;
        paragraphs($('#case-desc'), p.description);
        $('#case-tools').textContent = p.tags.join(', ');
        const v = $('#case-video'); v.hidden = !p.videoUrl; if (p.videoUrl) v.href = p.videoUrl;
        thumbs.replaceChildren(...shots.map((s, i) => { const b = el('button', { type: 'button', ariaLabel: `Show picture ${i + 1}` }, el('img', { src: s, alt: '' })); b.addEventListener('click', () => pick(i)); return b; }));
        thumbs.hidden = shots.length < 2;
        pick(0); dlg.showModal();
    }
    $('#case-close').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') pick(at + 1); if (e.key === 'ArrowLeft') pick(at - 1); });

    // About. The photo appears as soon as an image is set in projects.js or the admin page.
    const about = getAboutData();
    $('#about-title').textContent = about.title;
    paragraphs($('#about-desc'), about.desc);
    if (about.image) { const i = $('#about-img'); i.src = about.image; i.hidden = false; $('.about-grid').classList.add('has-photo'); }

    // Contact form
    const form = $('#contact-form'), status = $('#form-status');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = form.querySelector('button'), data = new FormData(form);
        data.set('_subject', `New website enquiry from ${data.get('name')}`);
        btn.disabled = true; btn.textContent = 'Sending'; status.className = 'form-status'; status.textContent = '';
        try {
            const r = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
            if (!r.ok) throw new Error(r.status);
            form.reset(); status.classList.add('ok'); status.textContent = 'Message sent. I will reply to your email within 24 hours.';
        } catch {
            // Nothing the visitor typed is lost: offer the same message on WhatsApp.
            const text = `Hi Atif, I'm ${data.get('name')} (${data.get('email')}). ${data.get('project_type')}: ${data.get('message')}`;
            status.classList.add('bad');
            status.replaceChildren('The message did not send. Your text is still here, so try again or ', el('a', { href: 'https://wa.me/923314820369?text=' + encodeURIComponent(text), target: '_blank', rel: 'noopener', textContent: 'send it on WhatsApp' }), '.');
        }
        btn.disabled = false; btn.textContent = 'Send message';
    });
})();
