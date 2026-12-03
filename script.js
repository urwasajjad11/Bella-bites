
// ========================================
// BELLA BITES - COMPLETE JAVASCRIPT
// ========================================

// RESTAURANT WHATSAPP NUMBER
const RESTAURANT_WHATSAPP = "923374938320";

// ========================================
// FOOD PRODUCTS
// ========================================

const products = [
  { id: 1, name: "Margherita Pizza", price: 12 },
  { id: 2, name: "Classic Burger", price: 10 },
  { id: 3, name: "Creamy Pasta", price: 14 },
  { id: 4, name: "Pepperoni Pizza", price: 15 },
  { id: 5, name: "Cheese Burger", price: 11 },
  { id: 6, name: "Chocolate Cake", price: 8 }
];

// ========================================
// SAVE ORDER FOR ADMIN DASHBOARD
// ========================================

function saveBellaBitesOrder(orderData) {

  const storageKey = "bellaBitesOrders";

  let orders = [];

  try {
    orders = JSON.parse(
      localStorage.getItem(storageKey) || "[]"
    );

    if (!Array.isArray(orders)) {
      orders = [];
    }

  } catch (error) {
    orders = [];
  }

  const newOrder = {
    id: orderData.id,
    customerName: orderData.customerName,
    customerPhone: orderData.customerPhone,
    customerAddress: orderData.customerAddress,
    items: orderData.items,
    total: Number(orderData.total),
    status: "Pending",
    date: new Date().toLocaleString()
  };

  orders.push(newOrder);

  localStorage.setItem(
    storageKey,
    JSON.stringify(orders)
  );
}

// ========================================
// CART
// ========================================

let cart = [];

// HTML ELEMENTS

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const foodGrid = document.getElementById("foodGrid");

// ========================================
// ADD TO CART
// ========================================

foodGrid.addEventListener("click", function(event) {

  const button = event.target.closest(".add-btn");

  if (!button) return;

  const id = Number(button.dataset.id);

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {

    existingItem.quantity++;

  } else {

    cart.push({
      id: id,
      quantity: 1
    });

  }

  renderCart();

  button.textContent = "Added ✓";

  setTimeout(() => {
    button.textContent = "Add +";
  }, 800);

});

// ========================================
// DISPLAY CART
// ========================================

function renderCart() {

  cartItems.innerHTML = "";

  if (cart.length === 0) {

    cartItems.innerHTML =
      '<p class="empty-cart">Your cart is empty. Add something delicious!</p>';

  }

  let total = 0;
  let count = 0;

  cart.forEach(item => {

    const product = products.find(
      product => product.id === item.id
    );

    if (!product) return;

    const itemTotal = product.price * item.quantity;

    total += itemTotal;
    count += item.quantity;

    const div = document.createElement("div");

    div.className = "cart-item";

    div.innerHTML = `
      <div class="cart-item-info">
        <strong>${product.name}</strong>
        <br>
        <small>$${product.price.toFixed(2)} each</small>
      </div>

      <div class="quantity-controls">

        <button data-action="decrease"
          data-id="${item.id}">−</button>

        <span>${item.quantity}</span>

        <button data-action="increase"
          data-id="${item.id}">+</button>

        <button class="remove-btn"
          data-action="remove"
          data-id="${item.id}">
          Remove
        </button>

      </div>

      <strong>$${itemTotal.toFixed(2)}</strong>
    `;

    cartItems.appendChild(div);

  });

  cartCount.textContent = count;

  cartTotal.textContent = "$" + total.toFixed(2);

}

// ========================================
// CART QUANTITY CONTROLS
// ========================================

cartItems.addEventListener("click", function(event) {

  const button = event.target.closest("button");

  if (!button) return;

  const id = Number(button.dataset.id);

  const action = button.dataset.action;

  const item = cart.find(item => item.id === id);

  if (!item) return;

  if (action === "increase") {

    item.quantity++;

  }

  if (action === "decrease") {

    item.quantity--;

    if (item.quantity <= 0) {

      cart = cart.filter(item => item.id !== id);

    }

  }

  if (action === "remove") {

    cart = cart.filter(item => item.id !== id);

  }

  renderCart();

});

// ========================================
// CLEAR CART
// ========================================

document.getElementById("clearCart").addEventListener(
  "click",
  function() {

    cart = [];

    renderCart();

    checkoutForm.hidden = true;

    orderConfirmation.hidden = true;

  }
);

// ========================================
// MENU FILTERS
// ========================================

const filterButtons = document.querySelectorAll(".filter-btn");

const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(button => {

  button.addEventListener("click", function() {

    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    this.classList.add("active");

    const category = this.dataset.category;

    foodCards.forEach(card => {

      const cardCategory = card.dataset.category;

      if (
        category === "all" ||
        category === cardCategory
      ) {

        card.style.display = "block";

      } else {

        card.style.display = "none";

      }

    });

  });

});

// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

  const isOpen = navLinks.classList.toggle("show");

  menuToggle.setAttribute("aria-expanded", isOpen);

  menuToggle.textContent = isOpen ? "✕" : "☰";

});

// CLOSE MOBILE MENU

navLinks.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", function() {

    navLinks.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.textContent = "☰";

  });

});

// ========================================
// CART BUTTON SCROLL
// ========================================

document.getElementById("cartButton").addEventListener(
  "click",
  function() {

    document.getElementById("cart").scrollIntoView({
      behavior: "smooth"
    });

  }
);

// ========================================
// CONTACT FORM
// ========================================

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {

    formMessage.textContent = "Please fill in all fields.";

    return;

  }

  formMessage.textContent =
    "Thank you, " + name + "! Your demo message is ready.";

  contactForm.reset();

});

// ========================================
// INITIAL CART DISPLAY
// ========================================

renderCart();

// ========================================
// CHECKOUT ELEMENTS
// ========================================

const checkoutButton = document.getElementById("checkoutButton");

const checkoutForm = document.getElementById("checkoutForm");

const orderConfirmation = document.getElementById("orderConfirmation");

// ========================================
// CHECKOUT BUTTON
// ========================================

checkoutButton.addEventListener("click", function() {

  if (cart.length === 0) {

    alert("Please add food items to your cart first!");

    return;

  }

  checkoutForm.hidden = false;

  checkoutForm.scrollIntoView({
    behavior: "smooth"
  });

});

// ========================================
// CONFIRM ORDER + WHATSAPP + ADMIN
// ========================================

checkoutForm.addEventListener("submit", function(event) {

  event.preventDefault();

  if (cart.length === 0) {

    alert("Please add food items first!");

    return;

  }

  // CUSTOMER DETAILS

  const name = document.getElementById("customerName").value.trim();

  const phone = document.getElementById("customerPhone").value.trim();

  const address = document.getElementById("customerAddress").value.trim();

  if (!name || !phone || !address) {

    alert("Please complete all delivery details.");

    return;

  }

  // UNIQUE ORDER ID

  const orderNumber = "BB" + Date.now().toString().slice(-6);

  // ORDER TOTAL AND ITEMS

  let total = 0;

  let orderDetails = "";

  const adminItems = [];

  cart.forEach(item => {

    const product = products.find(p => p.id === item.id);

    if (!product) return;

    const itemSubtotal = product.price * item.quantity;

    total += itemSubtotal;

    orderDetails +=
      `• ${product.name} x ${item.quantity} = $${itemSubtotal.toFixed(2)}\n`;

    adminItems.push(
      `${product.name} x ${item.quantity}`
    );

  });

  // ========================================
  // SAVE ORDER IN ADMIN DASHBOARD
  // ========================================

  try {

    saveBellaBitesOrder({

      id: orderNumber,

      customerName: name,

      customerPhone: phone,

      customerAddress: address,

      items: adminItems.join(", "),

      total: total

    });

  } catch (error) {

    alert("Unable to save your order. Please try again.");

    return;

  }

  // ========================================
  // WHATSAPP MESSAGE
  // ========================================

  const whatsappMessage = `
🍽️ *NEW ORDER - BELLA BITES*

Order ID: ${orderNumber}

👤 *Customer Details*

Name: ${name}
Phone: ${phone}
Address: ${address}

🛒 *ORDER ITEMS*

${orderDetails}

💰 *TOTAL: $${total.toFixed(2)}*

Please confirm this order.

Thank you!
`;

  const whatsappURL =
    "https://wa.me/" +
    RESTAURANT_WHATSAPP +
    "?text=" +
    encodeURIComponent(whatsappMessage);

  // OPEN WHATSAPP

  window.open(whatsappURL, "_blank");

  // ========================================
  // ORDER CONFIRMATION
  // ========================================

  orderConfirmation.innerHTML = "";

  const heading = document.createElement("h3");

  heading.textContent = "✓ Order Saved!";

  const thankYou = document.createElement("p");

  thankYou.textContent = "Thank you, " + name + "!";

  const orderIdText = document.createElement("p");

  orderIdText.textContent = "Order ID: " + orderNumber;

  const totalText = document.createElement("p");

  totalText.textContent = "Total: $" + total.toFixed(2);

  const instruction = document.createElement("p");

  instruction.textContent =
    "Your order is saved. Please send the pre-filled WhatsApp message to complete your order.";

  orderConfirmation.append(
    heading,
    thankYou,
    orderIdText,
    totalText,
    instruction
  );

  orderConfirmation.hidden = false;

  orderConfirmation.scrollIntoView({
    behavior: "smooth"
  });

  // RESET CART AFTER SAVING ORDER

  cart = [];

  renderCart();

  checkoutForm.reset();

  checkoutForm.hidden = true;

});
