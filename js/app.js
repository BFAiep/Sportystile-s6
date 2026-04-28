document.addEventListener("DOMContentLoaded", async () => {
  renderProducts();
  updateCartUI();
  await initAuth();

  document.getElementById("login-btn").addEventListener("click", login);
  document.getElementById("logout-btn").addEventListener("click", logout);
  document.getElementById("show-checkout-btn").addEventListener("click", handleCheckoutAccess);
  document.getElementById("checkout-form").addEventListener("submit", handleCheckoutSubmit);
  document.getElementById("new-order-btn").addEventListener("click", resetStore);
});

function renderProducts() {
  const container = document.getElementById("products-container");
  container.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <p class="product-price">$${product.price.toLocaleString("es-CL")}</p>
        <button class="btn primary" onclick="addToCart(${product.id})">Agregar al carrito</button>
      </div>
    `;

    container.appendChild(card);
  });
}

function getCart() {
  return JSON.parse(sessionStorage.getItem("cart")) || [];

  if (!cartData) return [];

    const now = new Date().getTime();
  if (now - cartData.timestamp > cartData.expiresIn) {
    sessionStorage.removeItem("cart");
    return [];
  }
  
  return cartData.items || [];
}

function saveCart(cart) {
  const carData = {
    items: cart,
    timestamp: new Date().getTime(),
    expiresIn:24 * 60 * 60 * 1000
  };
  sessionStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(productId) {
  const cart = getCart();
  const product = products.find(p => p.id === productId);

  const existingProduct = cart.find(item => item.id === productId);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  saveCart(cart);
  updateCartUI();
}

function updateCartUI() {
  const cartContainer = document.getElementById("cart-container");
  const cartTotal = document.getElementById("cart-total");
  const cart = getCart();

  if (cart.length === 0) {
    cartContainer.innerHTML = `<p class="empty-text">Tu carrito está vacío.</p>`;
    cartTotal.textContent = "0";
    return;
  }

  let total = 0;

  cartContainer.innerHTML = cart.map(item => {
    total += item.price * item.quantity;
    return `
      <div class="cart-item">
        <p><strong>${item.name}</strong></p>
        <p>Precio: $${item.price.toLocaleString("es-CL")}</p>
        <p>Cantidad: ${item.quantity}</p>
        <p>Subtotal: $${(item.price * item.quantity).toLocaleString("es-CL")}</p>
      </div>
    `;
  }).join("");

  cartTotal.textContent = total.toLocaleString("es-CL");
}

async function handleCheckoutAccess() {
  const cart = getCart();
  const checkoutSection = document.querySelector(".checkout-section");

  if (cart.length === 0) {
    alert("Debes agregar al menos un producto al carrito.");
    return;
  }

  if (!auth0Client || !(await auth0Client.isAuthenticated())) {
    alert("Debes iniciar sesión con Auth0 antes de continuar con la compra.");
    return;
  }

  checkoutSection.scrollIntoView({ behavior: "smooth" });
}

function clearErrors() {
  const errorFields = ["fullName", "address", "email", "phone"];
  errorFields.forEach(field => {
    document.getElementById(`error-${field}`).textContent = "";
  });
}

function validateForm(data) {
  clearErrors();
  let isValid = true;

  if (!data.fullName.trim() || data.fullName.trim().length < 3) {
    document.getElementById("error-fullName").textContent = "Ingresa un nombre válido.";
    isValid = false;
  }

  if (!data.address.trim() || data.address.trim().length < 5) {
    document.getElementById("error-address").textContent = "Ingresa una dirección válida.";
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    document.getElementById("error-email").textContent = "Ingresa un correo electrónico válido.";
    isValid = false;
  }

  const phoneRegex = /^[0-9]{8,12}$/;
  if (!phoneRegex.test(data.phone)) {
    document.getElementById("error-phone").textContent = "Ingresa un teléfono válido, solo con números.";
    isValid = false;
  }

  return isValid;
}

function handleCheckoutSubmit(event) {
  event.preventDefault();

  const cart = getCart();
  if (cart.length === 0) {
    alert("No hay productos en el carrito.");
    return;
  }

  const formData = {
    fullName: document.getElementById("fullName").value,
    address: document.getElementById("address").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value
  };

  const isValid = validateForm(formData);

  if (!isValid) {
    return;
  }

  showConfirmation(formData, cart);

  sessionStorage.removeItem("cart");
  updateCartUI();
  document.getElementById("checkout-form").reset();
}

function showConfirmation(userData, cart) {
  const confirmationSection = document.getElementById("confirmation-section");
  const confirmationMessage = document.getElementById("confirmation-message");
  const confirmationDetail = document.getElementById("confirmation-detail");

  let total = 0;

  const detailHtml = cart.map(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    return `
      <div class="cart-item">
        <p><strong>${item.name}</strong></p>
        <p>Cantidad: ${item.quantity}</p>
        <p>Subtotal: $${subtotal.toLocaleString("es-CL")}</p>
      </div>
    `;
  }).join("");

  confirmationMessage.textContent = `Gracias por tu compra, ${userData.fullName}. Tu pedido será enviado a ${userData.address}.`;

  confirmationDetail.innerHTML = `
    <p><strong>Correo:</strong> ${userData.email}</p>
    <p><strong>Teléfono:</strong> ${userData.phone}</p>
    <h3 style="margin:16px 0 10px 0;">Detalle del pedido</h3>
    ${detailHtml}
    <p style="margin-top: 16px;"><strong>Total pagado:</strong> $${total.toLocaleString("es-CL")}</p>
  `;

  confirmationSection.classList.remove("hidden");
  confirmationSection.scrollIntoView({ behavior: "smooth" });
}

function resetStore() {
  document.getElementById("confirmation-section").classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}