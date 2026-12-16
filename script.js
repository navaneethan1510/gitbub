const defaultMenu = [
  {
    id: "margherita",
    name: "Margherita Pizza",
    category: "Pizza",
    price: 10.99,
    rating: 4.8,
    description: "Tomato basil sauce, mozzarella, olive oil, and fresh basil.",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "pepperoni",
    name: "Pepperoni Feast",
    category: "Pizza",
    price: 13.49,
    rating: 4.7,
    description: "Crisp pepperoni, mozzarella, roasted peppers, and herb crust.",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "smash-burger",
    name: "Double Smash Burger",
    category: "Burgers",
    price: 11.99,
    rating: 4.9,
    description: "Two seared patties, cheddar, pickles, lettuce, and house sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "spicy-chicken",
    name: "Spicy Chicken Burger",
    category: "Burgers",
    price: 10.49,
    rating: 4.6,
    description: "Crispy chicken, hot glaze, slaw, and cooling ranch.",
    image: "https://images.unsplash.com/photo-1606755962773-d324e2dabd43?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "berry-cooler",
    name: "Berry Lime Cooler",
    category: "Drinks",
    price: 4.99,
    rating: 4.5,
    description: "Mixed berries, lime, soda, mint, and crushed ice.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "iced-coffee",
    name: "Caramel Iced Coffee",
    category: "Drinks",
    price: 5.49,
    rating: 4.7,
    description: "Cold coffee, caramel, cream, and a soft vanilla finish.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "choco-lava",
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: 6.99,
    rating: 4.9,
    description: "Warm chocolate cake with molten center and vanilla cream.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "berry-cheesecake",
    name: "Berry Cheesecake",
    category: "Desserts",
    price: 6.49,
    rating: 4.6,
    description: "Creamy cheesecake, biscuit base, and fresh berry compote.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "family-combo",
    name: "Family Pizza Combo",
    category: "Combos",
    price: 27.99,
    rating: 4.8,
    description: "Two pizzas, garlic bread, four drinks, and dessert bites.",
    image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=900&q=80"
  }
];

const categories = ["All", "Pizza", "Burgers", "Drinks", "Desserts", "Combos"];
const storageKeys = {
  menu: "cravecart-menu",
  cart: "cravecart-cart",
  orders: "cravecart-orders"
};

let menuItems = readStorage(storageKeys.menu, defaultMenu);
let cart = readStorage(storageKeys.cart, []);
let orders = readStorage(storageKeys.orders, []);
let activeCategory = "All";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

const els = {
  pages: document.querySelectorAll(".page"),
  navLinks: document.querySelectorAll(".main-nav a"),
  nav: document.querySelector(".main-nav"),
  navToggle: document.querySelector(".nav-toggle"),
  cartCount: document.querySelector(".cart-count"),
  featuredGrid: document.querySelector(".featured-grid"),
  menuGrid: document.querySelector(".menu-grid"),
  categoryTabs: document.querySelector(".category-tabs"),
  menuSearch: document.querySelector("#menuSearch"),
  cartItems: document.querySelector(".cart-items"),
  checkoutItems: document.querySelector(".checkout-items"),
  cartSubtotal: document.querySelector("#cartSubtotal"),
  cartDelivery: document.querySelector("#cartDelivery"),
  cartTax: document.querySelector("#cartTax"),
  cartTotal: document.querySelector("#cartTotal"),
  checkoutTotal: document.querySelector("#checkoutTotal"),
  checkoutForm: document.querySelector(".checkout-form"),
  confirmationText: document.querySelector("#confirmationText"),
  adminForm: document.querySelector(".admin-form"),
  adminMenuList: document.querySelector(".admin-menu-list"),
  adminOrders: document.querySelector(".admin-orders")
};

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getTotals() {
  const subtotal = cart.reduce((sum, item) => {
    const menuItem = menuItems.find((dish) => dish.id === item.id);
    return sum + (menuItem ? menuItem.price * item.quantity : 0);
  }, 0);
  const delivery = subtotal > 0 ? 2.99 : 0;
  const tax = subtotal * 0.08;
  return {
    subtotal,
    delivery,
    tax,
    total: subtotal + delivery + tax
  };
}

function dishCard(dish) {
  return `
    <article class="dish-card">
      <img src="${dish.image}" alt="${dish.name}">
      <div class="dish-body">
        <div class="dish-meta">
          <h3 class="dish-title">${dish.name}</h3>
          <span class="price">${money.format(dish.price)}</span>
        </div>
        <p class="dish-desc">${dish.description}</p>
        <div class="rating-row">
          <span>★ ${dish.rating}</span>
          <span>${dish.category}</span>
        </div>
        <button class="btn btn-primary full-btn" type="button" data-add="${dish.id}">
          <i data-lucide="shopping-cart"></i> Add to Cart
        </button>
      </div>
    </article>
  `;
}

function renderFeatured() {
  els.featuredGrid.innerHTML = menuItems
    .slice(0, 3)
    .map(dishCard)
    .join("");
}

function renderCategories() {
  els.categoryTabs.innerHTML = categories
    .map((category) => `<button type="button" class="${category === activeCategory ? "active-category" : ""}" data-category="${category}">${category}</button>`)
    .join("");
}

function renderMenu() {
  const search = els.menuSearch.value.trim().toLowerCase();
  const visibleItems = menuItems.filter((dish) => {
    const matchesCategory = activeCategory === "All" || dish.category === activeCategory;
    const matchesSearch = `${dish.name} ${dish.description} ${dish.category}`.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  els.menuGrid.innerHTML = visibleItems.length
    ? visibleItems.map(dishCard).join("")
    : `<div class="empty-state">No dishes match your search.</div>`;
}

function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, quantity: 1 });
  }
  saveCart();
}

function updateQuantity(id, delta) {
  const existing = cart.find((item) => item.id === id);
  if (!existing) return;
  existing.quantity += delta;
  if (existing.quantity <= 0) {
    cart = cart.filter((item) => item.id !== id);
  }
  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
}

function saveCart() {
  writeStorage(storageKeys.cart, cart);
  renderCart();
  renderCheckout();
  updateCartCount();
}

function updateCartCount() {
  els.cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function renderCart() {
  const totals = getTotals();
  els.cartSubtotal.textContent = money.format(totals.subtotal);
  els.cartDelivery.textContent = money.format(totals.delivery);
  els.cartTax.textContent = money.format(totals.tax);
  els.cartTotal.textContent = money.format(totals.total);

  if (!cart.length) {
    els.cartItems.innerHTML = `<div class="empty-state">Your cart is empty. Add something delicious from the menu.</div>`;
    return;
  }

  els.cartItems.innerHTML = cart.map((item) => {
    const dish = menuItems.find((menuItem) => menuItem.id === item.id);
    if (!dish) return "";
    return `
      <article class="cart-item">
        <img src="${dish.image}" alt="${dish.name}">
        <div>
          <h3>${dish.name}</h3>
          <span>${money.format(dish.price)} each</span>
        </div>
        <div class="quantity-control cart-actions">
          <button class="icon-btn" type="button" data-qty="${dish.id}" data-delta="-1" aria-label="Decrease quantity"><i data-lucide="minus"></i></button>
          <strong>${item.quantity}</strong>
          <button class="icon-btn" type="button" data-qty="${dish.id}" data-delta="1" aria-label="Increase quantity"><i data-lucide="plus"></i></button>
          <button class="icon-btn remove-btn" type="button" data-remove="${dish.id}" aria-label="Remove item"><i data-lucide="trash-2"></i></button>
        </div>
      </article>
    `;
  }).join("");
}

function renderCheckout() {
  const totals = getTotals();
  els.checkoutTotal.textContent = money.format(totals.total);
  els.checkoutItems.innerHTML = cart.length
    ? cart.map((item) => {
        const dish = menuItems.find((menuItem) => menuItem.id === item.id);
        if (!dish) return "";
        return `<div class="checkout-item"><span>${item.quantity} x ${dish.name}</span><strong>${money.format(dish.price * item.quantity)}</strong></div>`;
      }).join("")
    : `<div class="empty-state">No items selected yet.</div>`;
}

function placeOrder(formData) {
  if (!cart.length) {
    location.hash = "#menu";
    return;
  }

  const totals = getTotals();
  const order = {
    id: `ORD-${Date.now().toString().slice(-6)}`,
    customer: formData.get("name"),
    payment: formData.get("payment"),
    status: "Preparing",
    items: cart.map((item) => {
      const dish = menuItems.find((menuItem) => menuItem.id === item.id);
      return {
        name: dish.name,
        quantity: item.quantity,
        price: dish.price
      };
    }),
    total: totals.total
  };

  orders.unshift(order);
  writeStorage(storageKeys.orders, orders);
  cart = [];
  saveCart();
  els.confirmationText.textContent = `${order.id} is confirmed for ${order.customer}. Total paid: ${money.format(order.total)}.`;
  renderOrders();
  location.hash = "#confirmation";
}

function renderAdminMenu() {
  els.adminMenuList.innerHTML = menuItems.map((dish) => `
    <div class="admin-row">
      <div>
        <strong>${dish.name}</strong>
        <small>${dish.category} · ${money.format(dish.price)}</small>
      </div>
      <button class="icon-btn remove-btn" type="button" data-delete-dish="${dish.id}" aria-label="Delete menu item"><i data-lucide="trash-2"></i></button>
    </div>
  `).join("");
}

function renderOrders() {
  els.adminOrders.innerHTML = orders.length
    ? orders.map((order) => `
        <div class="order-row">
          <div>
            <strong>${order.id} · ${money.format(order.total)}</strong>
            <small>${order.customer} · ${order.items.length} item groups</small>
          </div>
          <select class="order-status" data-order-status="${order.id}">
            ${["Preparing", "Out for delivery", "Delivered", "Cancelled"].map((status) => `<option ${status === order.status ? "selected" : ""}>${status}</option>`).join("")}
          </select>
        </div>
      `).join("")
    : `<div class="empty-state">No orders yet. Test checkout to create one.</div>`;
}

function addAdminDish(formData) {
  const name = formData.get("name").trim();
  const item = {
    id: `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`,
    name,
    category: formData.get("category"),
    price: Number(formData.get("price")),
    rating: 4.5,
    description: formData.get("description").trim(),
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80"
  };
  menuItems.push(item);
  writeStorage(storageKeys.menu, menuItems);
  renderAll();
}

function deleteDish(id) {
  menuItems = menuItems.filter((dish) => dish.id !== id);
  cart = cart.filter((item) => item.id !== id);
  writeStorage(storageKeys.menu, menuItems);
  saveCart();
  renderAll();
}

function updateOrderStatus(id, status) {
  const order = orders.find((entry) => entry.id === id);
  if (!order) return;
  order.status = status;
  writeStorage(storageKeys.orders, orders);
}

function showPage() {
  const pageId = location.hash.replace("#", "") || "home";
  els.pages.forEach((page) => page.classList.toggle("active-page", page.id === pageId));
  els.navLinks.forEach((link) => link.classList.toggle("active-link", link.getAttribute("href") === `#${pageId}`));
  els.nav.classList.remove("open");
  els.navToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function renderAll() {
  renderFeatured();
  renderCategories();
  renderMenu();
  renderCart();
  renderCheckout();
  renderAdminMenu();
  renderOrders();
  updateCartCount();
  refreshIcons();
}

document.body.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const qtyButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");
  const categoryButton = event.target.closest("[data-category]");
  const deleteDishButton = event.target.closest("[data-delete-dish]");

  if (addButton) {
    addToCart(addButton.dataset.add);
    refreshIcons();
  }

  if (qtyButton) {
    updateQuantity(qtyButton.dataset.qty, Number(qtyButton.dataset.delta));
    refreshIcons();
  }

  if (removeButton) {
    removeFromCart(removeButton.dataset.remove);
    refreshIcons();
  }

  if (categoryButton) {
    activeCategory = categoryButton.dataset.category;
    renderCategories();
    renderMenu();
    refreshIcons();
  }

  if (deleteDishButton) {
    deleteDish(deleteDishButton.dataset.deleteDish);
  }
});

els.navToggle.addEventListener("click", () => {
  const isOpen = els.nav.classList.toggle("open");
  els.navToggle.setAttribute("aria-expanded", String(isOpen));
});

els.menuSearch.addEventListener("input", () => {
  renderMenu();
  refreshIcons();
});

els.checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  placeOrder(new FormData(event.currentTarget));
  event.currentTarget.reset();
  refreshIcons();
});

document.querySelectorAll(".auth-card").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    location.hash = "#menu";
  });
});

els.adminForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addAdminDish(new FormData(event.currentTarget));
  event.currentTarget.reset();
});

els.adminOrders.addEventListener("change", (event) => {
  if (event.target.matches("[data-order-status]")) {
    updateOrderStatus(event.target.dataset.orderStatus, event.target.value);
  }
});

window.addEventListener("hashchange", showPage);

renderAll();
showPage();
