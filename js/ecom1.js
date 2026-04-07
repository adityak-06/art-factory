// CONFIG
const products = [
  {
    id: 1,
    name: "Watercolor Set",
    description: "24 vibrant colors",
    price: 1299,
    icon: "🎨"
  },
  {
    id: 2,
    name: "Sketchbook",
    description: "100 pages",
    price: 449,
    icon: "📓"
  },
  {
    id: 3,
    name: "Pencil Set",
    description: "12 graphite pencils",
    price: 599,
    icon: "✏️"
  },
  {
    id: 4,
    name: "Brush Set",
    description: "8 premium brushes",
    price: 899,
    icon: "🖌️"
  }
];

let cartCount = 0;

// RENDER PRODUCTS
function renderProducts() {
  const grid = document.getElementById("products-grid");

  grid.innerHTML = products.map(p => `
    <div class="bg-white p-6 rounded-xl shadow">
      <div class="text-5xl mb-4 text-center">${p.icon}</div>
      <h4 class="font-bold text-lg">${p.name}</h4>
      <p class="text-gray-500 text-sm">${p.description}</p>
      <p class="text-purple-600 font-bold text-xl mt-2">₹${p.price}</p>
      <button onclick="addToCart()" class="btn-primary w-full mt-4">
        Add to Cart
      </button>
    </div>
  `).join("");
}

// ADD TO CART
function addToCart() {
  cartCount++;
  document.getElementById("cart-count").textContent = cartCount;
}

// EVENTS
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();

  document.getElementById("shop-now-btn").addEventListener("click", () => {
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
});
