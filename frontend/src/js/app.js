const STORAGE_KEY = 'nami_carrinho';

const getCart = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
const saveCart = (cart) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  updateBadge();
};

const parsePrice = (text) => parseFloat(text.replace(/[^\d,]/g, '').replace(',', '.')) || 0;
const formatPrice = (value) => 'R$' + value.toFixed(2).replace('.', ',');

function updateBadge() {
  const total = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('a[aria-label="Carrinho"]').forEach((link) => {
    let badge = link.querySelector('.cart-badge');
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'cart-badge';
      link.appendChild(badge);
    }
    badge.textContent = total;
    badge.hidden = total === 0;
  });
}

function addItem(title, price, img) {
  const cart = getCart();
  const id = `${title}|${img}`;
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, title, price, img, qty: 1 });
  }

  saveCart(cart);
}

//busca em tempo real + clique na lupa
function initSearch() {
  const input = document.getElementById('busca');
  const form = document.querySelector('.search');
  const cards = Array.from(document.querySelectorAll('.products .card'));
  if (!input || !cards.length) return;

  const emptyMsg = document.createElement('p');
  emptyMsg.className = 'search-empty';
  emptyMsg.textContent = 'Nenhum produto encontrado.';
  emptyMsg.hidden = true;
  document.querySelector('.products').after(emptyMsg);

  const normalize = (str) =>
    str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const filterCards = () => {
    const term = normalize(input.value.trim());
    let visibleCount = 0;

    cards.forEach((card) => {
      const match = normalize(card.textContent).includes(term);
      card.style.display = match ? '' : 'none';
      if (match) visibleCount++;
    });

    emptyMsg.hidden = visibleCount > 0;
  };

  input.addEventListener('input', filterCards);
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    filterCards();
    input.focus();
  });
  form?.querySelector('svg')?.addEventListener('click', () => {
    filterCards();
    input.focus();
  });
}

//botao de adicionar nos card e em produto.html
function initAddButtons() {
  // cards das paginas (index, combos, bebidas, molhos)
  document.querySelectorAll('.products .card').forEach((card) => {
    const title = card.querySelector('.card__title')?.textContent.trim();
    const priceText = card.querySelector('.card__price')?.textContent.trim();
    const img = card.querySelector('img')?.getAttribute('src');
    if (!title || !priceText || !img) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'card__add';
    btn.textContent = '+';
    btn.setAttribute('aria-label', `Adicionar ${title} ao carrinho`);

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      addItem(title, parsePrice(priceText), img);
      btn.textContent = '✓';
      setTimeout(() => (btn.textContent = '+'), 700);
    });

    card.appendChild(btn);
  });

  // pagina de detalhe (produto.html)
  const detailBtn = document.querySelector('.detail .btn');
  if (detailBtn) {
    detailBtn.addEventListener('click', () => {
      const title = document.querySelector('.detail__name')?.textContent.trim();
      const priceText = document.querySelector('.detail__price')?.textContent.trim();
      const img = document.querySelector('.detail__photo')?.getAttribute('src');
      if (title && priceText && img) {
        addItem(title, parsePrice(priceText), img);
        detailBtn.textContent = 'Adicionado ao carrinho ✓';
        setTimeout(() => (detailBtn.textContent = 'Adicionar ao carrinho'), 1000);
      }
    });
  }
}

//pra renderizar a pagina carrinho.html
function initCartPage() {
  const listEl = document.getElementById('cart-list');
  const summaryEl = document.getElementById('cart-summary');
  const totalEl = document.getElementById('cart-total');
  if (!listEl) return;

  const render = () => {
    const cart = getCart();
    listEl.innerHTML = '';

    if (!cart.length) {
      summaryEl.hidden = true;
      listEl.innerHTML = `
        <div class="cart__empty">
          <p>Seu carrinho está vazio.</p>
          <a class="btn" href="index.html">Ver cardápio</a>
        </div>`;
      return;
    }

    summaryEl.hidden = false;
    let total = 0;

    cart.forEach((item, index) => {
      total += item.price * item.qty;
      const row = document.createElement('article');
      row.className = 'cart-item';
      row.innerHTML = `
        <img class="cart-item__img" src="${item.img}" alt="${item.title}">
        <div class="cart-item__info">
          <h3 class="cart-item__title">${item.title}</h3>
          <p class="cart-item__price">${formatPrice(item.price * item.qty)}</p>
        </div>
        <div class="cart-item__qty">
          <button type="button" data-action="dec" aria-label="Diminuir">-</button>
          <span>${item.qty}</span>
          <button type="button" data-action="inc" aria-label="Aumentar">+</button>
        </div>
      `;

      row.querySelector('[data-action="dec"]').addEventListener('click', () => {
        if (cart[index].qty > 1) cart[index].qty--;
        else cart.splice(index, 1);
        saveCart(cart);
        render();
      });

      row.querySelector('[data-action="inc"]').addEventListener('click', () => {
        cart[index].qty++;
        saveCart(cart);
        render();
      });

      listEl.appendChild(row);
    });

    totalEl.textContent = formatPrice(total);
  };

  document.getElementById('clear-cart-btn')?.addEventListener('click', () => {
    saveCart([]);
    render();
  });

  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    alert('Pedido enviado para o NAMI Sushi Bar!');
    saveCart([]);
    render();
  });

  render();
}

//tela de perfil do ususario
function initProfilePage() {
  const form = document.getElementById('profile-form');
  if (!form) return;

  const fields = {
    nome: document.getElementById('cli-nome'),
    telefone: document.getElementById('cli-telefone'),
    endereco: document.getElementById('cli-endereco'),
    bairro: document.getElementById('cli-bairro'),
    comp: document.getElementById('cli-comp')
  };

  const fotoInput = document.getElementById('foto-cliente');
  const fotoPreview = document.getElementById('foto-preview');
  const fotoPlaceholder = document.getElementById('foto-placeholder');
  const statusMsg = document.getElementById('profile-status');

  const showPhoto = (src) => {
    if (!src) return;
    fotoPreview.src = src;
    fotoPreview.hidden = false;
    fotoPlaceholder.hidden = true;
  };

  // carrega dados salvos anteriormente
  const saved = JSON.parse(localStorage.getItem('nami_perfil')) || {};
  Object.keys(fields).forEach((key) => {
    if (saved[key]) fields[key].value = saved[key];
  });
  showPhoto(saved.foto);

  // troca a foto do cliente
  fotoInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      showPhoto(reader.result);
      saved.foto = reader.result;
    };
    reader.readAsDataURL(file);
  });

  // salva nome, telefone e endereco
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = { foto: saved.foto || '' };
    Object.keys(fields).forEach((key) => (data[key] = fields[key].value.trim()));
    try {
      localStorage.setItem('nami_perfil', JSON.stringify(data));
    } catch (_) {}
    statusMsg.hidden = false;
    setTimeout(() => (statusMsg.hidden = true), 2500);
  });

  // envio simples de duvida
  document.getElementById('faq-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const campo = document.getElementById('cli-duvida');
    alert('Sua dúvida foi enviada! Responderemos em breve.');
    campo.value = '';
  });
}

initProfilePage();

updateBadge();
initSearch();
initAddButtons();
initCartPage();