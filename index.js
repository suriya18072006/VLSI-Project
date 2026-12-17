// --- Sample products ---
const products = [
  { id: 1, name: "Minimal Tee", price: 399, img: "https://picsum.photos/seed/tee/400/300" },
  { id: 2, name: "Sleek Sneakers", price: 2499, img: "https://picsum.photos/seed/sneakers/400/300" },
  { id: 3, name: "Vintage Backpack", price: 1899, img: "https://picsum.photos/seed/bag/400/300" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// --- Elements ---
const productsEl = document.getElementById("products");
const cartBtn = document.getElementById("cart-btn");
const cartCount = document.getElementById("cart-count");
const cartEl = document.getElementById("cart");
const productListEl = document.getElementById("product-list");
const checkoutEl = document.getElementById("checkout");
const confirmationEl = document.getElementById("order-confirmation");

// --- Render products ---
function renderProducts(filter = "") {
  productsEl.innerHTML = "";
  products
    .filter(p => p.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach(p => {
      const div = document.createElement("div");
      div.className = "product";
      div.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button class="add" onclick="addToCart(${p.id})">Add to Cart</button>
      `;
      productsEl.appendChild(div);
    });
}

// --- Add to cart ---
function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else {
    const p = products.find(p => p.id === id);
    cart.push({ ...p, qty: 1 });
  }
  saveCart();
  updateCartCount();
  alert("Added to cart!");
}

// --- Save cart ---
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// --- Update cart count ---
function updateCartCount() {
  cartCount.textContent = cart.reduce((s, i) => s + i.qty, 0);
}

// --- Show cart page ---
cartBtn.addEventListener("click", () => {
  productListEl.classList.add("hidden");
  cartEl.classList.remove("hidden");
  renderCart();
});

// --- Render cart ---
function renderCart() {
  const cartItemsEl = document.getElementById("cart-items");
  const summaryEl = document.getElementById("cart-summary");
  cartItemsEl.innerHTML = "";
  if (cart.length === 0) {
    cartItemsEl.innerHTML = "<p>Your cart is empty.</p>";
    summaryEl.textContent = "";
    return;
  }
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    cartItemsEl.innerHTML += `
      <div>
        <span>${item.name} × ${item.qty}</span>
        <button class="remove" onclick="removeItem(${item.id})">Remove</button>
      </div>`;
  });
  summaryEl.innerHTML = `<h3>Total: ₹${total}</h3>`;
}

// --- Remove item ---
function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartCount();
  renderCart();
}

// --- Checkout flow ---
document.getElementById("checkout-btn").addEventListener("click", () => {
  cartEl.classList.add("hidden");
  checkoutEl.classList.remove("hidden");
});

document.getElementById("back-to-shop").addEventListener("click", () => {
  cartEl.classList.add("hidden");
  productListEl.classList.remove("hidden");
});

document.getElementById("back-to-cart").addEventListener("click", () => {
  checkoutEl.classList.add("hidden");
  cartEl.classList.remove("hidden");
});

document.getElementById("checkout-form").addEventListener("submit", (e) => {
  e.preventDefault();
  localStorage.removeItem("cart");
  cart = [];
  updateCartCount();
  checkoutEl.classList.add("hidden");
  confirmationEl.classList.remove("hidden");
});

document.getElementById("back-home").addEventListener("click", () => {
  confirmationEl.classList.add("hidden");
  productListEl.classList.remove("hidden");
});

// --- Search ---
document.getElementById("search").addEventListener("input", (e) => {
  renderProducts(e.target.value);
});

// --- Init ---
renderProducts();
updateCartCount();

