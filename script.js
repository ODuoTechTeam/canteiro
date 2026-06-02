// ===== MOBILE MENU =====
const menuBtn = document.getElementById('menu-btn');
const menuIconOpen = document.getElementById('menu-icon-open');
const menuIconClose = document.getElementById('menu-icon-close');
const mobileMenu = document.getElementById('mobile-menu');

let menuOpen = false;

menuBtn.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('active', menuOpen);
  menuIconOpen.style.display = menuOpen ? 'none' : 'block';
  menuIconClose.style.display = menuOpen ? 'block' : 'none';
});

// Close mobile menu when clicking a link
document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('active');
    menuIconOpen.style.display = 'block';
    menuIconClose.style.display = 'none';
  });
});

// ===== EQUIPMENT CATEGORY TABS =====
const categories = [
  {
    name: "Compactação de Solo",
    image: "assets/Compactador-de-Solo.jpg",
    items: ["Placa vibratória", "Compactador 'sapo' 2 tempos", "Compactador 'sapo' 4 tempos"]
  },
  {
    name: "Concreto",
    image: "assets/concretagem.jpg",
    items: ["Mangote de imersão", "Motor vibrador 5 CV", "Betoneira 400 L", "Alisadora de concreto 36''", "Alisadora de concreto 48''", "Lixadeira de piso", "Lixadeira para concreto", "Cortadora de piso"]
  },
  {
    name: "Elevação de Carga",
    image: "assets/elevação-de-carga.jpg",
    items: ["Guincho de coluna 200 kg", "Guincho de coluna 400 kg", "Minigrua 500 kg", "Talha corrente 1.000 kg", "Talha corrente 3.000 kg"]
  },
  {
    name: "Andaimes",
    image: "assets/andaimes.webp",
    items: ["Painel de andaime 1 m", "Painel de andaime 1,5 m", "Rodízios giratórios", "Sapatas", "Plataformas metálicas", "Trava diagonal"]
  },
  {
    name: "Ferramentas Elétricas",
    image: "assets/ferramentas-eletricas.webp",
    items: ["Transformadora de solda", "Esmerilhadeira angular 4 1/2''", "Esmerilhadeira angular 9''", "Lixadeira angular", "Parafusadeira", "Furadeira 5/8", "Martelete perfurador"]
  },
  {
    name: "Demolição",
    image: "assets/demolicao.jpg",
    items: ["Martelo perfurador 7 kg", "Martelo rompedor 10 kg", "Martelo demolidor", "Martelo demolidor 16 kg", "Martelo demolidor 30 kg"]
  },
  {
    name: "Energia",
    image: "assets/energia.webp",
    items: ["Compressor de ar 5 pcm", "Gerador de energia 5 kVA", "Gerador de energia 10 kVA", "Gerador de energia 15 kVA"]
  },
  {
    name: "Serras",
    image: "assets/serras.jpg",
    items: ["Serra circular para mármore", "Serra circular para madeira", "Serra policorte para ferro"]
  },
  {
    name: "Limpeza",
    image: "assets/limpeza.png",
    items: ["Aspirador de pó e água", "Lavadora de alta pressão 150 bar", "Lavadora de alta pressão 250 bar", "Polidora de piso", "Enceradora industrial"]
  },
  {
    name: "Jardinagem",
    image: "assets/jardinagem.png",
    items: ["Roçadeira", "Cortador de grama", "Perfurador de solo", "Soprador de folhas"]
  }
];

const WHATSAPP_LINK = "https://wa.me/551154440222";
const tabsContainer = document.getElementById('category-tabs');
const detailContainer = document.getElementById('category-detail');
let activeIdx = 0;

function chevronSVG() {
  return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
}

function renderTabs() {
  tabsContainer.innerHTML = categories.map((cat, idx) =>
    `<button class="category-tab${idx === activeIdx ? ' active' : ''}" data-idx="${idx}">${cat.name}</button>`
  ).join('');
}

function renderDetail() {
  const cat = categories[activeIdx];
  const whatsappUrl = `${WHATSAPP_LINK}?text=${encodeURIComponent('Olá, gostaria de mais informações! [Por favor, enviar essa mensagem]')}`;

  detailContainer.innerHTML = `
    <div class="category-detail-image">
      <img src="${cat.image}" alt="${cat.name}" />
    </div>
    <div>
      <h3 class="category-detail-title">${cat.name}</h3>
      <ul class="category-items">
        ${cat.items.map(item => `
          <li>
            ${chevronSVG()}
            <span>${item}</span>
          </li>
        `).join('')}
      </ul>
      <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="margin-top: 1.5rem;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        Alugue na Canteiro
      </a>
    </div>
  `;

  // Trigger fade animation
  detailContainer.classList.remove('animate-fade-in');
  void detailContainer.offsetWidth; // force reflow
  detailContainer.classList.add('animate-fade-in');
}

tabsContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('.category-tab');
  if (!btn) return;
  activeIdx = parseInt(btn.dataset.idx);
  renderTabs();
  renderDetail();
  // Scroll active tab into view
  const activeTab = tabsContainer.querySelector('.category-tab.active');
  if (activeTab) {
    activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
  setTimeout(updateArrows, 300);
});

// Initial render
renderTabs();
renderDetail();

// ===== CATEGORY TABS SCROLL ARROWS =====
const tabsWrapper = document.getElementById('category-tabs-wrapper');
const arrowLeft = document.getElementById('tabs-arrow-left');
const arrowRight = document.getElementById('tabs-arrow-right');
const SCROLL_AMOUNT = 250;

function updateArrows() {
  const { scrollLeft, scrollWidth, clientWidth } = tabsContainer;
  const canScrollLeft = scrollLeft > 5;
  const canScrollRight = scrollLeft < scrollWidth - clientWidth - 5;

  arrowLeft.classList.toggle('visible', canScrollLeft);
  arrowRight.classList.toggle('visible', canScrollRight);
  tabsWrapper.classList.toggle('fade-left', canScrollLeft);
  tabsWrapper.classList.toggle('fade-right', canScrollRight);
}

arrowLeft.addEventListener('click', () => {
  tabsContainer.scrollBy({ left: -SCROLL_AMOUNT, behavior: 'smooth' });
});

arrowRight.addEventListener('click', () => {
  tabsContainer.scrollBy({ left: SCROLL_AMOUNT, behavior: 'smooth' });
});

tabsContainer.addEventListener('scroll', updateArrows);
window.addEventListener('resize', updateArrows);

// Run after tabs render
setTimeout(updateArrows, 50);

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.scroll-animate').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
  observer.observe(el);
});
