// =========================================================
// Andres Verona — portafolio
// =========================================================

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasGsap = typeof window.gsap !== 'undefined';
const isDesktop = () => window.matchMedia('(min-width: 901px)').matches;

// ---------- Hora y clima en Barranquilla ----------
function tick() {
  const t = new Intl.DateTimeFormat('es-CO', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/Bogota',
  }).format(new Date());
  document.querySelectorAll('.liveTime').forEach((el) => (el.textContent = t));
}
tick();
setInterval(tick, 15000);

async function loadWeather() {
  const els = document.querySelectorAll('.liveWeather');
  if (!els.length || typeof WeatherService === 'undefined') return;
  let text = 'clima no disponible';
  try {
    const data = await WeatherService.fetchWeather('Barranquilla');
    text = `${Math.round(data.main.temp)} °C, ${data.weather[0].description.toLowerCase()}`;
  } catch (e) {}
  els.forEach((el) => (el.textContent = text));
}
loadWeather();
setInterval(loadWeather, 10 * 60 * 1000);

// ---------- Menú ----------
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
const menuLabel = menuBtn.querySelector('.menu-label');

function setMenu(open) {
  menu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuLabel.textContent = open ? 'Cerrar' : 'Menú';
  document.body.style.overflow = open ? 'hidden' : '';
  if (open && hasGsap && !reduceMotion) {
    gsap.from('.menu nav li', { yPercent: 60, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'expo.out' });
    gsap.from('.menu-foot', { opacity: 0, duration: 0.6, delay: 0.2 });
  }
}
menuBtn.addEventListener('click', () => setMenu(menu.hidden));
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !menu.hidden) setMenu(false);
});

// ---------- Galería ----------
const viewer = document.getElementById('viewer');
const viewerImg = document.getElementById('viewerImg');
const viewerTitle = document.getElementById('viewerTitle');
const viewerNow = document.getElementById('viewerNow');
const viewerTotal = document.getElementById('viewerTotal');
const viewerPrev = document.getElementById('viewerPrev');
const viewerNext = document.getElementById('viewerNext');
let gallery = [];
let index = 0;
let galleryName = '';

function showImage(i) {
  index = (i + gallery.length) % gallery.length;
  viewerImg.src = gallery[index];
  viewerImg.alt = `${galleryName}, imagen ${index + 1} de ${gallery.length}`;
  viewerNow.textContent = index + 1;
  viewerPrev.hidden = viewerNext.hidden = gallery.length < 2;
  if (hasGsap && !reduceMotion) {
    gsap.fromTo(viewerImg, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' });
  }
}

// ---------- Información de cada proyecto ----------
const PROJECTS = {
  proyecto7: {
    type: 'Sitio web · Cliente',
    desc: 'Sitio de un estudio digital en Barranquilla: servicios de web, software, apps, SEO y branding, portafolio de trabajos, planes, blog y páginas por ciudad optimizadas para Google, con contacto directo por WhatsApp.',
    how: 'Maquetado a mano con HTML, CSS y JavaScript, con PHP para las páginas por ciudad y el formulario. Cada ciudad tiene su propia página pensada para aparecer en Google.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SEO local'],
    url: 'https://weblis.com.co/',
  },
  proyecto8: {
    type: 'Plataforma web · Cliente',
    desc: 'Plataforma de planes turísticos en Colombia: los viajeros exploran destinos por categoría, comparan agencias y precios, y eligen con quién vivir su plan. Incluye acceso para que las agencias publiquen sus planes.',
    how: 'Frontend en React con buscador y filtros por categoría, API en Node.js y Supabase para la base de datos y el inicio de sesión de las agencias.',
    stack: ['React', 'Node.js', 'Supabase'],
    url: 'https://chooseandenjoy.com/',
  },
  proyecto5: {
    type: 'Tienda en línea · Cliente',
    desc: 'Sitio web para una distribuidora de productos naturales en Barranquilla, con catálogo de productos destacados, guía de compra en 3 pasos y pedidos por WhatsApp con pago contra entrega.',
    how: 'WordPress con WooCommerce para el catálogo y Elementor para el diseño. Los pedidos llegan por WhatsApp y se pagan contra entrega.',
    stack: ['WordPress', 'WooCommerce', 'Elementor'],
    url: 'https://distribuidoralaroca.co/',
  },
  proyecto6: {
    type: 'Componente · Cliente',
    desc: 'Migración de un componente interactivo de JavaScript a múltiples frameworks: componentes nativos para Next.js, Astro, Vue y Angular, respetando la reactividad y el ciclo de vida de cada uno.',
    how: 'Partí del componente original en JavaScript y lo reescribí como componente nativo en cada framework, cuidando la reactividad, el montaje y la limpieza en cada uno.',
    stack: ['Next.js', 'Astro', 'Vue', 'Angular'],
    url: 'https://sosh.design/',
  },
  proyecto9: {
    type: 'Tienda en línea · Cliente',
    desc: 'Tienda en línea para una marca colombiana de ropa y accesorios inspirada en la flora y fauna del país, con catálogo por categorías, colecciones y promociones.',
    how: 'WordPress con Elementor para el diseño de la marca, con el catálogo organizado por categorías, colecciones y promociones.',
    stack: ['WordPress', 'Elementor'],
    url: 'https://408peces.com/',
  },
  proyecto10: {
    type: 'Plataforma web · Cliente',
    desc: 'Plataforma sobre péptidos en Colombia con catálogo, distribuidores verificados, agendamiento de consultas médicas, venta de ebook y blog informativo.',
    how: 'WordPress con Elementor, con agenda de citas médicas, venta del ebook y un blog informativo.',
    stack: ['WordPress', 'Elementor'],
    url: 'https://peptihub.co/',
  },
  proyecto1: {
    type: 'App móvil · Propia',
    desc: 'App móvil de contabilidad con sistema de inventarios, registro de productos y cálculo de ganancias.',
    how: 'Hecha en Flutter con Dart: un solo código para Android e iOS, con pantallas de inventario, productos y resumen de ganancias.',
    stack: ['Flutter', 'Dart'],
  },
  proyecto2: {
    type: 'App móvil · Propia',
    desc: 'Aplicación móvil para llevar el control en la universidad, con autenticación de usuarios.',
    how: 'Flutter y Dart para la app, y Supabase para el registro y el inicio de sesión.',
    stack: ['Flutter', 'Dart', 'Supabase'],
  },
  proyecto3: {
    type: 'Sistema web · Propio',
    desc: 'Sistema para crear torneos de fútbol: registra partidos, calcula automáticamente los puntos y genera las tablas de posiciones.',
    how: 'HTML, CSS y JavaScript puro en el frontend; Supabase guarda ligas y partidos, y la tabla de posiciones se calcula sola con cada resultado.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
  },
  proyecto4: {
    type: 'Sistema web · Propio',
    desc: 'Programa para administrar un negocio: ganancias, ventas, productos y clientes en un solo panel.',
    how: 'Frontend en React, API en Node.js y la base de datos en Neon.',
    stack: ['React', 'Node.js', 'Neon'],
  },
};

const viewerInfo = document.getElementById('viewerInfo');

function fillInfo(id) {
  const p = PROJECTS[id];
  viewer.classList.toggle('has-info', !!p);
  viewerInfo.hidden = !p;
  if (!p) return;
  document.getElementById('viType').textContent = p.type;
  document.getElementById('viName').textContent = viewerTitle.textContent;
  document.getElementById('viDesc').textContent = p.desc;
  document.getElementById('viHow').textContent = p.how;
  document.getElementById('viStack').innerHTML = p.stack.map((t) => `<li>${t}</li>`).join('');
  const link = document.getElementById('viLink');
  link.hidden = !p.url;
  if (p.url) link.href = p.url;
}

function openGallery(images, name, id) {
  gallery = images;
  galleryName = name;
  viewerTitle.textContent = name;
  viewerTotal.textContent = images.length;
  fillInfo(id);
  showImage(0);
  viewer.showModal();
  document.body.style.overflow = 'hidden';
}

document.querySelectorAll('[data-project]').forEach((btn) => {
  const id = btn.dataset.project;
  const count = Number(btn.dataset.count);
  const images = Array.from({ length: count }, (_, i) => `img/web/${id}-${i + 1}.webp`);
  btn.setAttribute('aria-label', `Ver ${count} pantallas de ${btn.dataset.name}`);
  btn.addEventListener('click', () => openGallery(images, btn.dataset.name, id));
});

document.querySelectorAll('[data-cert]').forEach((btn) => {
  btn.addEventListener('click', () => openGallery([btn.dataset.cert], 'Certificado'));
});

viewerPrev.addEventListener('click', () => showImage(index - 1));
viewerNext.addEventListener('click', () => showImage(index + 1));
document.getElementById('viewerClose').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => (document.body.style.overflow = ''));
viewer.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') showImage(index - 1);
  if (e.key === 'ArrowRight') showImage(index + 1);
});

let touchX = null;
viewerImg.addEventListener('touchstart', (e) => (touchX = e.touches[0].clientX), { passive: true });
viewerImg.addEventListener('touchend', (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) showImage(index + (dx < 0 ? 1 : -1));
  touchX = null;
});

// ---------- Deslizador de formación ----------
const slides = [...document.querySelectorAll('.slide')];
let slideAt = 0;
function goSlide(n) {
  slides[slideAt].classList.remove('is-active');
  slideAt = (n + slides.length) % slides.length;
  slides[slideAt].classList.add('is-active');
}
document.getElementById('slidePrev').addEventListener('click', () => goSlide(slideAt - 1));
document.getElementById('slideNext').addEventListener('click', () => goSlide(slideAt + 1));

// ---------- La pantalla flotante del hero cambia de proyecto ----------
const heroScreen = document.getElementById('heroScreen');
const screens = [7, 8, 5, 9, 10, 6].map((n) => `img/web/proyecto${n}-thumb.webp`);
screens.forEach((s) => (new Image().src = s));
let screenAt = 0;
setInterval(() => {
  screenAt = (screenAt + 1) % screens.length;
  if (hasGsap && !reduceMotion) {
    gsap.to(heroScreen, {
      opacity: 0,
      duration: 0.25,
      onComplete: () => {
        heroScreen.src = screens[screenAt];
        gsap.to(heroScreen, { opacity: 1, duration: 0.35 });
      },
    });
  } else {
    heroScreen.src = screens[screenAt];
  }
}, 2600);

// ---------- Movimiento ----------
if (hasGsap && !reduceMotion) {
  gsap.registerPlugin(ScrollTrigger);

  // Entrada del hero
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  intro
    .from('.ht-line > span', { yPercent: 105, duration: 1.3, stagger: 0.1 })
    .from('.hero-card-in', { opacity: 0, y: 80, rotate: -12, duration: 1.4 }, 0.35)
    .from('.hero-face', { opacity: 0, scale: 0.6, rotate: -30, duration: 1.4 }, 0.5)
    .from('.hero-lede', { opacity: 0, y: 24, duration: 1 }, 0.7)
    .from('.hero-ctas > *', { opacity: 0, y: 24, duration: 1, stagger: 0.08 }, 0.8)
    .from('.bar > *', { opacity: 0, y: -20, duration: 1, stagger: 0.1 }, 0.4);

  // La cara y la tarjeta siguen al ratón
  const hero = document.querySelector('.hero');
  const faceRing = document.querySelector('.hero-face-ring');
  const cardIn = document.querySelector('.hero-card-in');
  hero.addEventListener('pointermove', (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    gsap.to(faceRing, { rotateY: -14 + x * 30, rotateX: 8 - y * 24, duration: 0.8, ease: 'power3.out' });
    gsap.to(cardIn, { rotateY: -22 + x * 14, rotateX: 10 - y * 10, duration: 1, ease: 'power3.out' });
  });

  // Flotación suave
  gsap.to('.hero-card', { y: -14, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  gsap.to('.hero-face', { y: 12, duration: 3.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });

  // El hero se aleja
  gsap.to('.hero-title', {
    yPercent: -25,
    opacity: 0.2,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  // Reel: el marco crece y el monograma gira con el scroll
  gsap.fromTo(
    '.reel-frame',
    { scale: 0.86, rotateX: 18, transformPerspective: 1400 },
    { scale: 1, rotateX: 0, ease: 'none', scrollTrigger: { trigger: '.reel', start: 'top bottom', end: 'top 20%', scrub: true } }
  );
  gsap.to('.monogram', {
    rotate: 360,
    ease: 'none',
    scrollTrigger: { trigger: '.reel', start: 'top bottom', end: 'bottom top', scrub: true },
  });
  gsap.from('.logos', { opacity: 0, y: 30, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.logos', start: 'top 90%', once: true } });

  // Servicios: el monograma gira y las tarjetas entran desde los lados
  gsap.to('.services-mark', {
    rotate: -360,
    ease: 'none',
    scrollTrigger: { trigger: '.services', start: 'top bottom', end: 'bottom top', scrub: true },
  });

  const bar = document.querySelector('.bar');
  const mm = gsap.matchMedia();

  mm.add('(min-width: 901px)', () => {
    // Casos destacados: la ficha de la izquierda se queda fija y cambia de proyecto al bajar
    const spot = document.querySelector('.spot');
    const stage = document.getElementById('spotStage');
    const spotCases = gsap.utils.toArray('.spot-case');
    const infos = spotCases.map((c) => {
      const clone = c.querySelector('.spot-info').cloneNode(true);
      stage.appendChild(clone);
      return clone;
    });
    let spotAt = -1;

    const showCase = (i) => {
      if (i === spotAt) return;
      const prev = infos[spotAt];
      const next = infos[i];
      const down = i > spotAt;
      spotCases.forEach((c, k) => c.classList.toggle('is-on', k === i));
      if (prev) {
        gsap.killTweensOf(prev.children);
        gsap.to(prev.children, {
          y: down ? -40 : 40,
          opacity: 0,
          duration: 0.35,
          stagger: 0.03,
          ease: 'power2.in',
          onComplete: () => prev.classList.remove('is-active'),
        });
      }
      next.classList.add('is-active');
      gsap.killTweensOf(next.children);
      gsap.fromTo(
        next.children,
        { y: down ? 50 : -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.06, delay: prev ? 0.2 : 0, ease: 'expo.out' }
      );
      // las cifras cuentan hacia arriba
      next.querySelectorAll('.spot-stats dt').forEach((dt) => {
        const m = dt.textContent.match(/^(\$?)(\d+)(.*)$/);
        if (!m) return;
        const o = { v: 0 };
        gsap.to(o, {
          v: Number(m[2]),
          duration: 0.9,
          delay: 0.25,
          ease: 'power2.out',
          onUpdate: () => (dt.textContent = m[1] + Math.round(o.v) + m[3]),
        });
      });
      spotAt = i;
    };

    spot.classList.add('is-live');
    showCase(0);
    spotCases.forEach((c, i) => {
      ScrollTrigger.create({
        trigger: c,
        start: 'top 60%',
        end: 'bottom 40%',
        onEnter: () => showCase(i),
        onEnterBack: () => showCase(i),
        refreshPriority: -1,
      });
    });

    ScrollTrigger.create({
      trigger: spot,
      start: 'top 40px',
      end: 'bottom 40px',
      toggleClass: { targets: '.bar', className: 'on-light' },
      refreshPriority: -1,
    });

    // Claim anclado; el panel claro entra y los casos corren en horizontal
    const panel = document.querySelector('.panel');
    const track = document.querySelector('.track');
    const dist = () => track.scrollWidth - window.innerWidth;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.cases',
        start: 'top top',
        end: () => '+=' + (window.innerHeight * 1.2 + dist()),
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => bar.classList.toggle('on-light', self.progress > 0.12 && self.progress < 0.995),
        onLeave: () => bar.classList.remove('on-light'),
        onLeaveBack: () => bar.classList.remove('on-light'),
      },
    });
    tl.to('.claim', { xPercent: -6, opacity: 0.35, ease: 'none', duration: 1 }, 0)
      .fromTo(panel, { x: 0, xPercent: 100 }, { x: 0, xPercent: 4, ease: 'power2.inOut', duration: 1 }, 0)
      .to(track, { x: () => -dist(), ease: 'none', duration: 3 }, 1);

    // Muro: cada pantalla flota a su propia velocidad
    gsap.utils.toArray('.float').forEach((el, i) => {
      gsap.fromTo(
        el,
        { y: 120 + (i % 3) * 80, rotate: i % 2 ? 4 : -4 },
        {
          y: -(160 + (i % 3) * 120),
          rotate: i % 2 ? -2 : 2,
          ease: 'none',
          scrollTrigger: { trigger: '.wall', start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    });

    ['.svc-1', '.svc-2'].forEach((s, i) =>
      gsap.from(s, { x: -120, opacity: 0, duration: 1.2, delay: i * 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.services-stage', start: 'top 80%', once: true } })
    );
    ['.svc-3', '.svc-4'].forEach((s, i) =>
      gsap.from(s, { x: 120, opacity: 0, duration: 1.2, delay: i * 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.services-stage', start: 'top 80%', once: true } })
    );
  });

  mm.add('(max-width: 900px)', () => {
    ScrollTrigger.create({
      trigger: '.spot',
      start: 'top 40px',
      end: 'bottom 40px',
      toggleClass: { targets: '.bar', className: 'on-light' },
    });
    ScrollTrigger.create({
      trigger: '.panel',
      start: 'top 40px',
      end: 'bottom 40px',
      toggleClass: { targets: '.bar', className: 'on-light' },
    });
    gsap.utils.toArray('.case, .float, .svc').forEach((el) => {
      gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
  });

  // Entradas generales
  const reveal = (targets, trigger, opts = {}) =>
    gsap.from(targets, {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger, start: 'top 82%', once: true },
      ...opts,
    });

  reveal('.services-title', '.services');
  reveal(['.edu-photo', '.edu-title'], '.edu');
  reveal(['.slides', '.slides-nav'], '.edu-right');
  gsap.from('.cta-title span', {
    yPercent: 60,
    opacity: 0,
    duration: 1.3,
    stagger: 0.12,
    ease: 'expo.out',
    scrollTrigger: { trigger: '.cta', start: 'top 75%', once: true },
  });
  reveal(['.cta-sub', '.cta-ctas'], '.cta', { start: 'top 60%' });
  reveal('.foot-cols > *', '.foot', { start: 'top 90%' });
  gsap.from('.foot-mark', {
    yPercent: 40,
    opacity: 0,
    duration: 1.4,
    ease: 'expo.out',
    scrollTrigger: { trigger: '.foot-mark', start: 'top 95%', once: true },
  });
}

// ---------- Videos cortos: solo se reproducen cuando están a la vista ----------
(() => {
  const vids = document.querySelectorAll('.spot-video video');
  if (!vids.length) return;
  if (reduceMotion) return; // con movimiento reducido se queda la imagen fija
  if (!('IntersectionObserver' in window)) {
    vids.forEach((v) => v.play().catch(() => {}));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const v = e.target;
        if (e.isIntersecting) {
          if (v.preload === 'none') v.preload = 'auto';
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    },
    { threshold: 0.35 }
  );
  // Los clips se grabaron con un scroll pausado: se reproducen casi al triple para que se sientan ágiles
  const SPEED = 2.75;
  vids.forEach((v) => {
    v.defaultPlaybackRate = SPEED;
    v.playbackRate = SPEED;
    v.addEventListener('loadedmetadata', () => (v.playbackRate = SPEED));
    io.observe(v);
  });
})();

// ---------- Modo claro / oscuro ----------
(() => {
  const btn = document.getElementById('themeBtn');
  if (!btn) return;
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const sync = () => {
    const dark = root.dataset.theme === 'dark';
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    if (meta) meta.content = dark ? '#0b0f10' : '#f6f5f0';
  };
  sync();
  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    if (!reduceMotion) root.classList.add('theme-anim');
    root.dataset.theme = next;
    sync();
    try { localStorage.setItem('tema', next); } catch (e) {}
    setTimeout(() => root.classList.remove('theme-anim'), 500);
  });
})();
