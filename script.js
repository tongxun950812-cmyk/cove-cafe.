
const products = [
    { id: 1, name: "拿鐵", en: "Latte", price: 120, category: "coffee" },
    { id: 2, name: "美式", en: "Americano", price: 90, category: "coffee" },
    { id: 3, name: "卡布奇諾", en: "Cappuccino", price: 120, category: "coffee" },
    { id: 4, name: "焦糖瑪奇朵", en: "Caramel Macchiato", price: 140, category: "coffee" },
    { id: 5, name: "摩卡", en: "Mocha", price: 140, category: "coffee" },
    { id: 6, name: "義式濃縮", en: "Espresso", price: 100, category: "coffee" },

    { id: 7, name: "紅茶鮮奶", en: "Black Tea Latte", price: 120, category: "milk" },
    { id: 8, name: "抹茶鮮奶", en: "Matcha Latte", price: 140, category: "milk" },
    { id: 9, name: "黑糖鮮奶", en: "Brown Sugar Milk", price: 130, category: "milk" },
    { id: 10, name: "焙茶鮮奶", en: "Hojicha Latte", price: 140, category: "milk" },
    { id: 11, name: "伯爵鮮奶", en: "Earl Grey Tea Latte", price: 130, category: "milk" },
    { id: 12, name: "可可鮮奶", en: "Cocoa Milk", price: 130, category: "milk" },

    { id: 13, name: "紅茶", en: "Black Tea", price: 70, category: "tea" },
    { id: 14, name: "綠茶", en: "Green Tea", price: 70, category: "tea" },
    { id: 15, name: "伯爵茶", en: "Earl Grey Tea", price: 80, category: "tea" },

    { id: 16, name: "焦糖布丁", en: "Caramel Pudding", price: 90, category: "dessert" },
    { id: 17, name: "巴斯克乳酪蛋糕", en: "Basque Cheesecake", price: 150, category: "dessert" },
    { id: 18, name: "提拉米蘇", en: "Tiramisu", price: 160, category: "dessert" },
    { id: 19, name: "冰淇淋鬆餅", en: "Ice Cream Waffle", price: 180, category: "dessert" },
    { id: 20, name: "可麗露", en: "Canelé", price: 80, category: "dessert" },
    { id: 21, name: "馬卡龍", en: "Macaron", price: 70, category: "dessert" }
];


let cart = [];
let currentCategory = "all";
let currentTable = null;


const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const totalPriceEl = document.getElementById("totalPrice");
const cartItemsEl = document.getElementById("cartItems");
const currentTableEl = document.getElementById("currentTable");

const tableModal = document.getElementById("tableModal");
const startOrderBtn = document.getElementById("startOrderBtn");
const tableNumberInput = document.getElementById("tableNumber");

const cartBtn = document.getElementById("cartBtn");
const clearCartBtn = document.getElementById("clearCartBtn");
const submitOrderBtn = document.getElementById("submitOrderBtn");

const thankYouModal = document.getElementById("thankYouModal");
const closeThankYouBtn = document.getElementById("closeThankYouBtn");


renderProducts();


startOrderBtn.addEventListener("click", () => {
    const value = tableNumberInput.value;

    if (!value) {
        alert("請輸入桌號");
        return;
    }

    currentTable = value;
    currentTableEl.textContent = value;
    tableModal.style.display = "none";
});


function renderProducts() {
    productContainer.innerHTML = "";

    const keyword = searchInput.value?.toLowerCase() || "";

    const filtered = products.filter(p => {
        const matchCategory = currentCategory === "all" || p.category === currentCategory;
        const matchSearch =
            p.name.toLowerCase().includes(keyword) ||
            p.en.toLowerCase().includes(keyword);

        return matchCategory && matchSearch;
    });

    filtered.forEach(p => {
        const div = document.createElement("div");

        div.style.cssText = `
            background:white;
            padding:16px 18px;
            border-radius:16px;
            display:flex;
            justify-content:space-between;
            align-items:center;
            box-shadow:0 6px 15px rgba(0,0,0,0.05);
        `;

        div.innerHTML = `
            <div>
                <div style="font-weight:700;font-size:16px;">
                    ${p.name} / ${p.en}
                </div>
                <div style="color:#8b7d73;font-size:13px;">
                    ${p.category}
                </div>
            </div>

            <div style="text-align:right;min-width:160px;">
                <div style="font-weight:700;margin-bottom:6px;">
                    $${p.price}
                </div>

                <div style="display:flex;gap:8px;justify-content:flex-end;align-items:center;">
                    <button onclick="changeQty(this,-1)">-</button>
                    <span class="quantity">1</span>
                    <button onclick="changeQty(this,1)">+</button>
                </div>

                <button style="margin-top:8px;" onclick="addToCart(${p.id},this)">
                    加入
                </button>
            </div>
        `;

        productContainer.appendChild(div);
    });
}


window.changeQty = function(btn, num) {
    const qty = btn.parentElement.querySelector(".quantity");
    let value = parseInt(qty.textContent);
    value = Math.max(1, value + num);
    qty.textContent = value;
};


window.addToCart = function(id, btn) {
    const itemEl = btn.closest("div");
    const qty = parseInt(itemEl.querySelector(".quantity").textContent);

    const product = products.find(p => p.id === id);

    const existing = cart.find(c => c.id === id);

    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({
            id,
            name: product.name,
            en: product.en,
            price: product.price,
            qty
        });
    }

    updateCart();
};


function updateCart() {
    cartCount.textContent = cart.reduce((a, b) => a + b.qty, 0);

    let total = 0;
    cartItemsEl.innerHTML = "";

    if (cart.length === 0) {
        cartItemsEl.innerHTML = `<div class="empty-cart">尚未加入任何商品</div>`;
    }

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div>
                ${item.name} (${item.en}) x ${item.qty}
            </div>

            <div>
                $${item.price * item.qty}
                <button onclick="removeItem(${index})">❌</button>
            </div>
        `;

        cartItemsEl.appendChild(div);
    });

    totalPriceEl.textContent = `$${total}`;
}


window.removeItem = function(index) {
    cart.splice(index, 1);
    updateCart();
};


document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        currentCategory = btn.dataset.category;
        renderProducts();
    });
});


searchInput.addEventListener("input", renderProducts);


cartBtn.addEventListener("click", () => {
    document.querySelector(".cart-section").scrollIntoView({ behavior: "smooth" });
});


clearCartBtn.addEventListener("click", () => {
    cart = [];
    updateCart();
});


submitOrderBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("購物車是空的！");
        return;
    }

    cart = [];
    updateCart();

    thankYouModal.style.display = "flex";
});


closeThankYouBtn.addEventListener("click", () => {
    thankYouModal.style.display = "none";
});