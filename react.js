// --- Data Layer (State) ---
const products = [
    { id: 101, name: "AeroPulse Chrono", price: 14999, icon: "fa-solid fa-clock" },
    { id: 102, name: "Stratus ANC Pods", price: 8499, icon: "fa-solid fa-headphones-simple" },
    { id: 103, name: "Apex Leather Folio", price: 4299, icon: "fa-solid fa-wallet" },
    { id: 104, name: "Lumina Smart Beam", price: 24999, icon: "fa-solid fa-lightbulb" }
];

let cart = [];

// --- Component Initialization ---
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
});

// Render Catalog Cards
function renderProducts() {
    const grid = document.getElementById("product-grid");
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="image-container">
                <i class="${product.icon}"></i>
            </div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
            <button class="add-btn" onclick="addToCart(${product.id})">
                Add To Cart
            </button>
        </div>
    `).join('');
}

// --- App Control Logic ---
function toggleCart() {
    document.getElementById("cart-sidebar").classList.toggle("active");
    document.getElementById("cart-overlay").classList.toggle("active");
}

function addToCart(productId) {
    const itemExist = cart.find(item => item.id === productId);
    
    if (itemExist) {
        itemExist.quantity += 1;
    } else {
        const product = products.find(p => p.id === productId);
        cart.push({ ...product, quantity: 1 });
    }
    updateUI();
}

function changeQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateUI();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateUI();
}

// --- Computation Layer (Calculations & Badges) ---
function updateUI() {
    // 1. Calculate Badge Total
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    document.getElementById("cart-count").innerText = totalItems;

    // 2. Render Cart Item Rows
    const cartContainer = document.getElementById("cart-items");
    if (cart.length === 0) {
        cartContainer.innerHTML = `<p style="color: var(--text-muted); text-align: center; margin-top: 2rem;">Your cart is empty.</p>`;
    } else {
        cartContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>₹${(item.price * item.quantity).toLocaleString('en-IN')}</p>
                </div>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `).join('');
    }

    // 3. Financial Statements Math
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.18; // 18% GST standard
    const total = subtotal + tax;

    document.getElementById("cart-subtotal").innerText = `₹${subtotal.toLocaleString('en-IN', {minimumFractionDigits: 2})}`;
    document.getElementById("cart-tax").innerText = `₹${tax.toLocaleString('en-IN', {minimumFractionDigits: 2})}`;
    document.getElementById("cart-total").innerText = `₹${total.toLocaleString('en-IN', {minimumFractionDigits: 2})}`;
}

function checkout() {
    if (cart.length === 0) {
        alert("Your vault is empty! Add products to proceed.");
        return;
    }
    alert("🚀 Order successful! Transitioning to secure checkout gateway.");
    cart = [];
    updateUI();
    toggleCart();
}
