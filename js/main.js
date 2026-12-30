document.addEventListener('DOMContentLoaded', () => {
    const WA_NUMBER = '5491173668497';
    const EMAIL_TO = 'lucasnicolasaguiar@gmail.com';

    function openWhatsApp(message) {
        const base = ['https://', 'wa', '.me/', WA_NUMBER].join('');
        window.open(`${base}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    }

    // 1. Mobile Menu
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
        mobileLinks.forEach((link) => link.addEventListener('click', () => mobileMenu.classList.add('hidden')));
    }

    // 2. Gallery Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    function closeLightbox() {
        if (lightbox) {
            lightbox.classList.add('hidden');
            lightboxImg.src = '';
        }
    }

    document.querySelectorAll('.gallery-item').forEach((item) => {
        item.addEventListener('click', () => {
            lightboxImg.src = item.getAttribute('data-src');
            lightboxImg.alt = item.getAttribute('data-caption');
            lightboxCaption.textContent = item.getAttribute('data-caption');
            lightbox.classList.remove('hidden');
        });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

    // 3. Animated Scroll-Progress Pasaporte de Carreras
    const passportSection = document.getElementById('pasaporte');
    const stampsGrid = document.getElementById('stamps-grid');
    const stampCountEl = document.getElementById('stamp-count');
    const progressBar = document.getElementById('passport-progress-bar');
    const rewardBanner = document.getElementById('reward-banner');
    const resetBtn = document.getElementById('reset-passport-btn');
    const completedStamps = new Set();
    let manualMode = false;

    function renderPassport() {
        if (!stampsGrid) return;
        stampsGrid.innerHTML = '';
        for (let i = 1; i <= 10; i++) {
            const isCompleted = completedStamps.has(i);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `h-20 sm:h-24 rounded-2xl border flex flex-col items-center justify-center gap-1 transition-all duration-300 focus:outline-none ${
                isCompleted
                    ? 'stamp-active font-bold'
                    : 'bg-eire-black border-eire-border text-gray-400 hover:border-eire-emerald/60 hover:text-white'
            }`;
            btn.innerHTML = `
                <span class="text-xs uppercase tracking-wider opacity-80">Carrera</span>
                <span class="font-display font-black text-xl">${isCompleted ? '✓' : i}</span>
            `;
            btn.addEventListener('click', () => {
                manualMode = true;
                if (completedStamps.has(i)) completedStamps.delete(i);
                else completedStamps.add(i);
                updatePassportUI();
            });
            stampsGrid.appendChild(btn);
        }
    }

    function updatePassportUI() {
        const count = completedStamps.size;
        if (stampCountEl) stampCountEl.textContent = String(count);
        if (progressBar) progressBar.style.width = `${count * 10}%`;
        if (rewardBanner) rewardBanner.classList.toggle('hidden', count !== 10);
        renderPassport();
    }

    function handlePassportScroll() {
        if (manualMode || !passportSection) return;
        const rect = passportSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const start = windowHeight * 0.85;
        const end = windowHeight * 0.2;
        let progress = (start - rect.top) / (start - end);
        progress = Math.max(0, Math.min(1, progress));
        const targetCount = Math.round(progress * 10);

        if (targetCount !== completedStamps.size) {
            completedStamps.clear();
            for (let i = 1; i <= targetCount; i++) completedStamps.add(i);
            updatePassportUI();
        }
    }

    window.addEventListener('scroll', handlePassportScroll, { passive: true });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            manualMode = true;
            completedStamps.clear();
            updatePassportUI();
        });
    }

    updatePassportUI();

    // 4. WhatsApp & Mailto Form
    const btnWhatsapp = document.getElementById('btn-whatsapp');
    const btnEmail = document.getElementById('btn-email');
    const floatingWaBtn = document.getElementById('floating-wa-btn');
    const footerWaBtn = document.getElementById('footer-wa-btn');
    const feedbackBox = document.getElementById('form-feedback');

    function getFormData() {
        return {
            nombre: document.getElementById('nombre').value.trim(),
            contacto: document.getElementById('contacto').value.trim(),
            sede: document.getElementById('sede').value,
            objetivo: document.getElementById('objetivo').value.trim() || 'Sin mensaje adicional'
        };
    }

    function showFeedback(message) {
        if (!feedbackBox) return;
        feedbackBox.textContent = message;
        feedbackBox.classList.remove('hidden');
    }

    if (floatingWaBtn) {
        floatingWaBtn.addEventListener('click', () => {
            openWhatsApp('¡Hola Coach Nico! Quiero info sobre ÉIRE RT y las primeras 2 clases sin cargo.');
        });
    }

    if (footerWaBtn) {
        footerWaBtn.addEventListener('click', () => {
            openWhatsApp('¡Hola Coach Nico! Quiero info sobre ÉIRE RT y las primeras 2 clases sin cargo.');
        });
    }

    if (btnWhatsapp) {
        btnWhatsapp.addEventListener('click', () => {
            const { nombre, contacto, sede, objetivo } = getFormData();
            if (!nombre || !contacto) {
                showFeedback('Por favor completá tu Nombre y tu Email o Teléfono antes de enviar.');
                return;
            }
            const text = `¡Hola Coach Nico! Quiero sumarme a ÉIRE RT y probar las primeras 2 clases sin cargo.\n\n*Nombre:* ${nombre}\n*Contacto:* ${contacto}\n*Sede de interés:* ${sede}\n*Objetivo / Mensaje:* ${objetivo}`;
            openWhatsApp(text);
            showFeedback('¡Listo! Se abrió WhatsApp con tu mensaje pre-armado para Coach Nico.');
        });
    }

    if (btnEmail) {
        btnEmail.addEventListener('click', () => {
            const { nombre, contacto, sede, objetivo } = getFormData();
            if (!nombre || !contacto) {
                showFeedback('Por favor completá tu Nombre y tu Email o Teléfono antes de enviar.');
                return;
            }
            const subject = `Nueva consulta ÉIRE RT - ${nombre}`;
            const body = `Hola Coach Nico,\n\nQuiero sumarme a ÉIRE RT y probar las primeras 2 clases sin cargo.\n\nNombre: ${nombre}\nEmail o Teléfono: ${contacto}\nSede de interés: ${sede}\nObjetivo o Mensaje: ${objetivo}\n`;
            window.location.href = `mailto:${EMAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            showFeedback(`¡Listo! Se abrió tu aplicación de correo para enviar el mail a ${EMAIL_TO}.`);
        });
    }
});
