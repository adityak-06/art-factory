// SEARCH FUNCTION
const searchInput = document.getElementById("searchInput");
const productCards = document.querySelectorAll(".product-card");
const result = document.getElementById("result");

if (searchInput) {
    searchInput.addEventListener("keyup", function () {
        const keyword = searchInput.value.toLowerCase();
        let found = false;

        productCards.forEach(card => {
            const productName = card.querySelector("h4").textContent.toLowerCase();

            if (productName.includes(keyword)) {
                card.style.display = "block";
                found = true;
            } else {
                card.style.display = "none";
            }
        });

        if (keyword === "") {
            result.textContent = "";
            productCards.forEach(card => card.style.display = "block");
            return;
        }

        result.textContent = found ? "Product found" : "Product not found";
    });
}




// LOGOUT
function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}


    const products = [
        { id: 1, name: "Watercolor Set", desc: "24 vibrant professional colors", price: 1299, img: "images/watercolor.jpg" },
        { id: 2, name: "Sketchbook", desc: "100 premium acid-free pages", price: 449, img: "images/sketchbook.jpg" },
        { id: 3, name: "Graphite Pencil Set", desc: "12 graded sketching pencils", price: 599, img: "images/pencilset.jpg" },
        { id: 4, name: "Fine Detail Brushes", desc: "8 synthetic hair brushes", price: 899, img: "images/brush.jpg" },
        { id: 5, name: "Oil Pastel Set", desc: "50 rich blendable colors", price: 399, img: "images/oilpastel.jpg" },
        { id: 6, name: "Canvas Board", desc: "Triple primed cotton surface", price: 349, img: "images/canvas.jpg" },
        { id: 7, name: "Blending Stumps", desc: "Pack of 6 varied sizes", price: 699, img: "images/blendingstump.jpg" },
        { id: 8, name: "Precision Eraser", desc: "Mono zero detail eraser", price: 399, img: "images/eraser.jpg" },
        // New Products
       { id: 9, name: "Acrylic Paint Tube", desc: "Heavy body artist acrylic", price: 150, img: "images/9.jpg" },
{ id: 10, name: "Charcoal Sticks", desc: "Natural willow charcoal", price: 299, img: "images/10.jpg" },
{ id: 11, name: "Gouache Set", desc: "12 opaque water colors", price: 1899, img: "images/11.jpg" },
{ id: 12, name: "Linen Canvas", desc: "Large professional canvas", price: 2499, img: "images/12.jpg" },
{ id: 13, name: "Palette Knife", desc: "Stainless steel blade", price: 199, img: "images/13.jpg" },
{ id: 14, name: "Tracing Paper", desc: "50 sheets A4 pad", price: 349, img: "images/14.jpg" },
{ id: 15, name: "Calligraphy Ink", desc: "Deep black India ink", price: 450, img: "images/15.jpg" },
{ id: 16, name: "Glass Palette", desc: "Easy clean artist palette", price: 1199, img: "images/16.jpg" },
{ id: 17, name: "Colored Pencils", desc: "72 wax-based pencils", price: 3599, img: "images/17.jpg" },
{ id: 18, name: "Soft Pastels", desc: "Gallery quality pastels", price: 2199, img: "images/18.jpg" },
{ id: 19, name: "Fixative Spray", desc: "UV resistant protection", price: 850, img: "images/19.jpg" },
{ id: 20, name: "Clay Modeling Tools", desc: "12 piece essential set", price: 1299, img: "images/20.jpg" }
    ];

    function renderProducts(filter = "") {
        const grid = document.getElementById("product-grid");
        const filtered = products.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()));
        
        grid.innerHTML = filtered.map(p => `
            <div class="product-card bg-white p-6 rounded-2xl shadow text-center flex flex-col">
                <img src="${p.img}" alt="${p.name}" class="product-image">
                <h4 class="font-bold text-lg">${p.name}</h4>
                <p class="text-gray-500 text-sm mt-2 flex-grow">${p.desc}</p>
                <p class="text-purple-600 font-bold text-xl mt-4">₹${p.price}</p>
                <button onclick="addToCart(${p.id})" class="btn-primary w-full mt-6">Add to Cart</button>
            </div>
        `).join("");
    }

    function addToCart(id) {
        const product = products.find(p => p.id === id);
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }
        
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        alert(`${product.name} added to cart!`);
    }

    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const count = cart.reduce((sum, item) => sum + item.qty, 0);
        document.getElementById("cart-count").textContent = count;
    }

  

    function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

    // Search Logic
    document.getElementById("searchInput").addEventListener("input", (e) => {
        renderProducts(e.target.value);
    });

    document.addEventListener("DOMContentLoaded", () => {
        renderProducts();
        updateCartCount();
        
    });
document.getElementById("loginBtn").onclick = () => {
    window.location.href = "login.html";
};


// ===== SIDEBAR LOGIC =====

const profile = document.getElementById("profile");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const logoutBtn = document.getElementById("logoutBtn");

const user = JSON.parse(localStorage.getItem("user"));

// Set user data
if (user) {
    document.getElementById("userName").innerText = user.name;
    document.getElementById("userEmail").innerText = user.email;
    profile.innerText = user.name.charAt(0).toUpperCase();
}

// Open sidebar
function openSidebar() {
    sidebar.style.right = "0";
    overlay.classList.remove("hidden");
}

// Close sidebar
function closeSidebar() {
    sidebar.style.right = "-300px";
    overlay.classList.add("hidden");
    isOpen = false;
}

// Toggle sidebar
let isOpen = false;

profile.addEventListener("click", () => {
    if (isOpen) {
        closeSidebar();
    } else {
        openSidebar();
    }
    isOpen = !isOpen;
});
// Close when clicking outside
overlay.addEventListener("click", closeSidebar);

// Logout
logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("user");
    window.location.href = "login.html";
});


document.addEventListener("DOMContentLoaded", () => {

    const profile = document.getElementById("profile");
    const loginBtn = document.getElementById("loginBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    const logoutBtn = document.getElementById("logoutBtn");

    const user = JSON.parse(localStorage.getItem("user"));

    // SHOW PROFILE IF LOGGED IN
    if (user) {
        profile.classList.remove("hidden");
        loginBtn.classList.add("hidden");

        profile.innerText = user.name.charAt(0).toUpperCase();

        document.getElementById("userName").innerText = user.name;
        document.getElementById("userEmail").innerText = user.email;
    }

    // SIDEBAR OPEN
    function openSidebar() {
        sidebar.style.right = "0";
        overlay.classList.remove("hidden");
    }

    // SIDEBAR CLOSE
    function closeSidebar() {
        sidebar.style.right = "-300px";
        overlay.classList.add("hidden");
    }

    // TOGGLE
    profile.addEventListener("click", () => {
        if (sidebar.style.right === "0px") {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    // OUTSIDE CLICK
    overlay.addEventListener("click", closeSidebar);

    // LOGOUT
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("user");
        window.location.href = "login.html";
    });

});