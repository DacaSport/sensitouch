const CONFIG = {
  whatsappNumber: "584245329551",
  productName: "Balón Molten Sensi Touch V5FLC",
  messages: {
    general: "Hola Daca Sport, quiero comprar el Balón Molten Sensi Touch V5FLC. ¿Me indican precio, disponibilidad y opciones de envío gratis?",
    detal: "Hola Daca Sport, quiero comprar 1 Balón Molten Sensi Touch V5FLC. ¿Cuál es el precio y disponibilidad?",
    mayor: "Hola Daca Sport, quiero precio al mayor del Balón Molten Sensi Touch V5FLC. ¿A partir de cuántas unidades aplica?"
  }
};

const state = {
  quantity: 1,
  mode: "detal"
};

function whatsappUrl(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function setupDirectWhatsAppLinks() {
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    const type = link.dataset.whatsapp || "general";
    const message = CONFIG.messages[type] || CONFIG.messages.general;
    link.setAttribute("href", whatsappUrl(message));
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener");
  });
}

function cartMessage() {
  const modeText = state.mode === "mayor" ? "al mayor / por volumen" : "al detal";
  const shippingText = "Delivery gratis en Guanare o envío gratis por Zoom/Tealca, según cobertura.";
  return `Hola Daca Sport, quiero comprar y negociar por WhatsApp. Producto: ${CONFIG.productName}. Cantidad: ${state.quantity}. Tipo de compra: ${modeText}. ${shippingText} ¿Me confirman precio final, disponibilidad y forma de pago?`;
}

function updateCartUI() {
  document.querySelectorAll("[data-cart-count]").forEach((item) => {
    item.textContent = state.quantity;
  });

  const qty = document.querySelector("[data-qty]");
  if (qty) qty.textContent = state.quantity;

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mode === state.mode);
  });

  const cartWhatsapp = document.querySelector("[data-cart-whatsapp]");
  if (cartWhatsapp) {
    cartWhatsapp.href = whatsappUrl(cartMessage());
    cartWhatsapp.target = "_blank";
    cartWhatsapp.rel = "noopener";
  }
}

function openCart() {
  document.body.classList.add("cart-active");
  const drawer = document.querySelector("[data-cart-drawer]");
  const overlay = document.querySelector("[data-cart-overlay]");
  if (drawer) {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
  }
  if (overlay) overlay.classList.add("is-open");
  updateCartUI();
}

function closeCart() {
  document.body.classList.remove("cart-active");
  const drawer = document.querySelector("[data-cart-drawer]");
  const overlay = document.querySelector("[data-cart-overlay]");
  if (drawer) {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  }
  if (overlay) overlay.classList.remove("is-open");
}

function setupCart() {
  document.querySelectorAll("[data-open-cart]").forEach((button) => {
    button.addEventListener("click", openCart);
  });

  document.querySelectorAll("[data-close-cart], [data-cart-overlay]").forEach((button) => {
    button.addEventListener("click", closeCart);
  });

  const plus = document.querySelector("[data-qty-plus]");
  const minus = document.querySelector("[data-qty-minus]");

  if (plus) {
    plus.addEventListener("click", () => {
      state.quantity = Math.min(99, state.quantity + 1);
      if (state.quantity >= 6) state.mode = "mayor";
      updateCartUI();
    });
  }

  if (minus) {
    minus.addEventListener("click", () => {
      state.quantity = Math.max(1, state.quantity - 1);
      if (state.quantity < 6 && state.mode === "mayor") state.mode = "detal";
      updateCartUI();
    });
  }

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      if (state.mode === "mayor" && state.quantity < 6) state.quantity = 6;
      updateCartUI();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCart();
  });

  updateCartUI();
}

function setupRevealAnimations() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  items.forEach((item) => observer.observe(item));
}

function setupTilt() {
  const target = document.querySelector("[data-tilt]");
  if (!target) return;

  target.addEventListener("pointermove", (event) => {
    const rect = target.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    target.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
  });

  target.addEventListener("pointerleave", () => {
    target.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
  });
}

function hideLoader() {
  const loader = document.querySelector(".loader");
  if (!loader) return;
  window.setTimeout(() => loader.classList.add("is-hidden"), 320);
}

document.addEventListener("DOMContentLoaded", () => {
  setupDirectWhatsAppLinks();
  setupCart();
  setupRevealAnimations();
  setupTilt();
  hideLoader();
});
