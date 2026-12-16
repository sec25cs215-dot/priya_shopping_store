const products = [
  { id: 1, name: 'T-Shirt', price: 499, icon: '👕' },
  { id: 2, name: 'Shoes', price: 1299, icon: '👟' },
  { id: 3, name: 'Bag', price: 799, icon: '👜' },
  { id: 4, name: 'Watch', price: 1999, icon: '⌚' },
  { id: 5, name: 'Cap', price: 299, icon: '🧢' }
];

let cart = [];

const productsDiv = document.getElementById('products');
const cartSummary = document.getElementById('cart-summary');
const cartList = document.getElementById('cart-list');
const searchBox = document.getElementById('search');

function showProducts(list) {
  productsDiv.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product';
    card.innerHTML = `
      <div style="font-size:60px">${p.icon}</div>
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productsDiv.appendChild(card);
  });
}

function addToCart(id) {
  cart.push(products.find(p => p.id === id));
  updateCart();
}

function updateCart() {
  const total = cart.reduce((sum, p) => sum + p.price, 0);
  cartSummary.textContent = `Cart: ${cart.length} items, Total ₹${total}`;
  cartList.innerHTML = cart.map(p => `<p>${p.icon} ${p.name} - ₹${p.price}</p>`).join('');
}

document.getElementById('clear-btn').addEventListener('click', () => {
  cart = [];
  updateCart();
});

searchBox.addEventListener('input', () => {
  const text = searchBox.value.toLowerCase();
  showProducts(products.filter(p => p.name.toLowerCase().includes(text)));
});

document.getElementById('checkout-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const total = cart.reduce((sum, p) => sum + p.price, 0);
  const msg = document.getElementById('order-msg');

  if (cart.length === 0) {
    msg.textContent = 'Cart is empty. Please add products first.';
    return;
  }

  const order = {
    name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    address: document.getElementById('address').value,
    items: cart.map(p => p.name),
    total: total
  };

  await fetch('/order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order)
  });

  msg.textContent = `Thank you, ${order.name}! Your order of ₹${total} is placed. 🎉`;
  cart = [];
  updateCart();
  e.target.reset();
});

showProducts(products);
const authMsg = document.getElementById('auth-msg');

document.getElementById('register-btn').addEventListener('click', async () => {
  const res = await fetch('/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: document.getElementById('reg-name').value,
      email: document.getElementById('reg-email').value,
      password: document.getElementById('reg-password').value
    })
  });
  const data = await res.json();
  authMsg.textContent = data.message;
});

document.getElementById('login-btn').addEventListener('click', async () => {
  const res = await fetch('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: document.getElementById('reg-email').value,
      password: document.getElementById('reg-password').value
    })
  });
  const data = await res.json();
  authMsg.textContent = data.success ? `Welcome, ${data.name}! 🎉` : data.message;
});
