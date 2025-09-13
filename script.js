// Sample products
const products = [
  { name: 'Luxury Watch', price: 199.99, image: 'khushi.webp' },
  { name: 'Sport Watch', price: 129.99, image: 'vivek.jpg' },
  { name: 'Smart Watch', price: 249.99, image: '1.jpg' },
  { name: 'Classic Watch', price: 179.99, image: 'U.jpg' },
  { name: 'Digital Watch', price: 89.99, image: 'Y.jpg' },
  { name: 'Gold Watch', price: 299.99, image: 'T.jpg' },

  // 🆕 New products
  { name: 'Casual Watch', price: 69.99, image: 'ku.avif' },
  { name: 'Leather Watch', price: 159.99, image: '2.avif' },
  { name: 'Military Watch', price: 189.99, image: 'hero.avif' },
  { name: 'Analog Watch', price: 109.99, image: 'shreya.webp' },
  { name: 'Men’s Watch', price: 139.99, image: 'mens.webp' },
  { name: 'Women’s Watch', price: 149.99, image: 'womens.webp' },
  { name: 'Steel Watch', price: 179.99, image: 'steels.webp' },
  { name: 'Fashion Watch', price: 89.99, image: 'fashion watch.webp' },
  { name: 'Limited Edition', price: 399.99, image: 'limited.webp' },
  { name: 'Chronograph Watch', price: 219.99, image: 'chronograph.webp' },
  { name: 'Rolex Watch', price: 600.99, image: 'rolex.jpg' },
  { name: 'Timex', price: 100.99, image: 'timex.jpg' },

];

// Load products
function loadProducts() {
  const grid = document.getElementById('product-grid');
  grid.innerHTML = '';
  products.forEach(product => {
    grid.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p>$${product.price.toFixed(2)}</p>
        <button>Add to Cart</button>
      </div>
    `;
  });
}

window.onload = loadProducts;

// Search function
function searchProducts() {
  const input = document.getElementById('search').value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(input));
  
  const grid = document.getElementById('product-grid');
  grid.innerHTML = '';
  filtered.forEach(product => {
    grid.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p>$${product.price.toFixed(2)}</p>
        <button>Add to Cart</button>
      </div>
    `;
  });
}

// Modal handling
function openModal(type) {
  document.getElementById('auth-modal').style.display = 'flex';
  document.getElementById('login-form').classList.toggle('hidden', type !== 'login');
  document.getElementById('signup-form').classList.toggle('hidden', type !== 'signup');
}

function closeModal() {
  document.getElementById('auth-modal').style.display = 'none';
}






























function addToCart(name, price) {
  cartCount++;
  document.getElementById("cart-count").innerText = cartCount;
  console.log(`Added to cart: ${name} - $${price}`);
}

function loadProducts() {
  const container = document.getElementById("product-list");

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h2>${product.name}</h2>
      <p>$${product.price}</p>
      <button onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>
    `;

    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", loadProducts);



