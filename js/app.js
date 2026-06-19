const productsEl = document.getElementById('products');
const cartToggle = document.getElementById('cart-toggle');
const cartEl = document.getElementById('cart');
const cartItemsEl = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');
const closeCartBtn = document.getElementById('close-cart');
const checkoutForm = document.getElementById('checkout-form');

let CART = JSON.parse(localStorage.getItem('cart') || '{}');

function saveCart(){localStorage.setItem('cart', JSON.stringify(CART));renderCart();}

function format(n){return n.toFixed(2)}

function renderProducts(){productsEl.innerHTML='';
  PRODUCTS.forEach(p=>{
    const card = document.createElement('article');card.className='product';
    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="row">
        <strong>$${format(p.price)}</strong>
        <button data-id="${p.id}">Add</button>
      </div>`;
    productsEl.appendChild(card);
  });
  productsEl.querySelectorAll('button[data-id]').forEach(btn=>btn.addEventListener('click',e=>{
    const id = e.currentTarget.dataset.id; addToCart(Number(id));
  }));
}

function addToCart(id){CART[id]=(CART[id]||0)+1;saveCart();}

function removeFromCart(id){delete CART[id];saveCart();}

function changeQty(id, delta){CART[id]=Math.max(0,(CART[id]||0)+delta); if(CART[id]===0) delete CART[id]; saveCart();}

function renderCart(){cartItemsEl.innerHTML='';
  const ids = Object.keys(CART).map(Number);
  let total = 0; let count = 0;
  if(ids.length===0){cartItemsEl.innerHTML='<p>Your cart is empty.</p>'}
  ids.forEach(id=>{
    const p = PRODUCTS.find(x=>x.id===id); if(!p) return;
    const qty = CART[id]; total += p.price*qty; count += qty;
    const item = document.createElement('div'); item.className='cart-item';
    item.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <div class="meta">
        <div>${p.title}</div>
        <div>$${format(p.price)} × ${qty}</div>
      </div>
      <div class="controls">
        <button data-action="dec" data-id="${id}">−</button>
        <button data-action="inc" data-id="${id}">+</button>
        <button data-action="del" data-id="${id}">✕</button>
      </div>`;
    cartItemsEl.appendChild(item);
  });
  cartTotalEl.textContent = format(total);
  cartCountEl.textContent = String(count);
  cartItemsEl.querySelectorAll('button').forEach(b=>b.addEventListener('click',e=>{
    const id = Number(e.currentTarget.dataset.id);
    const a = e.currentTarget.dataset.action;
    if(a==='inc') changeQty(id,1);
    if(a==='dec') changeQty(id,-1);
    if(a==='del') removeFromCart(id);
  }));
}

cartToggle.addEventListener('click',()=>{cartEl.classList.toggle('open'); cartEl.setAttribute('aria-hidden', cartEl.classList.contains('open')? 'false':'true');});
closeCartBtn.addEventListener('click',()=>{cartEl.classList.remove('open'); cartEl.setAttribute('aria-hidden','true');});

checkoutForm.addEventListener('submit',e=>{
  e.preventDefault();
  if(Object.keys(CART).length===0){alert('Cart is empty');return}
  const name = document.getElementById('name').value; const email = document.getElementById('email').value;
  // Simulate order
  alert(`Thanks ${name}! Order placed for ${email}. Total: $${cartTotalEl.textContent}`);
  CART = {}; saveCart(); checkoutForm.reset(); cartEl.classList.remove('open');
});

renderProducts(); renderCart();
