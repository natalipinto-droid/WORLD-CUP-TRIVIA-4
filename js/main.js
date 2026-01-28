const elements = document.querySelectorAll('.fade-up');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

elements.forEach(el => observer.observe(el));

function openModal(type) {
  const modal = document.getElementById("infoModal");
  const title = document.getElementById("modalTitle");
  const desc = document.getElementById("modalDescription");

  if (type === "torneo") {
    title.innerText = "Modo Torneo";
    desc.innerText = "Compite en tiempo real contra otros jugadores y escala en el ranking global.";
  }

  if (type === "experto") {
    title.innerText = "Modo Experto";
    desc.innerText = "Preguntas avanzadas, desafíos extremos y acceso exclusivo.";
  }

  modal.style.display = "flex";
}

function closeModal() {
  document.getElementById("infoModal").style.display = "none";
}
const form = document.getElementById("paymentForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const status = document.getElementById("paymentStatus");
  const button = form.querySelector("button");

  button.disabled = true;
  button.innerText = "Procesando...";

  status.className = "payment-status loading";
  status.innerHTML = `
    <div class="loader"></div>
    Procesando pago seguro...
  `;

  setTimeout(() => {
    status.className = "payment-status success";
    status.innerText = "✅ Pago exitoso. Acceso desbloqueado.";

    button.innerText = "Listo";

    // OPCIONAL: cerrar modal solo
    // setTimeout(closeModal, 1500);

  }, 2500);
});
document.addEventListener("click", e => {
  console.log("CLICK EN:", e.target);
});

function openModal(type) {
  document.getElementById("paymentModal").style.display = "flex";

  document.querySelector(".step-info").style.display = "block";
  document.querySelector(".step-payment").style.display = "none";

  document.getElementById("modalTitle").innerText =
    type === "torneo" ? "Modo Torneo" : "Modo Experto";
}

function closeModal() {
  document.getElementById("paymentModal").style.display = "none";
}

function goToPayment() {
  document.querySelector(".step-info").style.display = "none";
  document.querySelector(".step-payment").style.display = "block";
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("paymentForm");
  const status = document.getElementById("paymentStatus");

  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();

    status.innerText = "⏳ Procesando pago...";

    setTimeout(() => {
      status.innerText = "✅ Pago exitoso. Bienvenido a Premium 🎉";
    }, 2000);
  });
});
function openPaymentModal(mode) {
  const modal = document.getElementById("paymentModal");
  const text = document.getElementById("paymentText");

  if (mode === "torneo") {
    text.innerText = "Acceso al Modo Torneo - $5.000 COP";
  } else {
    text.innerText = "Acceso al Modo Experto - $8.000 COP";
  }

  modal.style.display = "flex";
}

function closePaymentModal() {
  document.getElementById("paymentModal").style.display = "none";
}

function fakePay() {
  alert("✅ Pago simulado exitoso\nDisfruta tu modo PREMIUM");
  closePaymentModal();
}

function startClassic() {
  alert("🎮 Iniciando modo clásico");
}

function openModal(type) {
  const modal = document.getElementById("paymentModal");
  const title = document.getElementById("modalTitle");

  title.innerText =
    type === "torneo"
      ? "Modo Torneo"
      : "Modo Experto";

  modal.style.display = "flex";
}

function closeModal() {
  document.getElementById("paymentModal").style.display = "none";
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("paymentForm");
  const status = document.getElementById("paymentStatus");

  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();

    status.innerText = "⏳ Procesando pago...";

    setTimeout(() => {
      status.innerText = "✅ Pago exitoso. Acceso desbloqueado.";
    }, 2000);
  });
});
function startGame() {
  alert("⚽ Comenzando el juego... ¡Prepárate!");
}
function goToModes() {
  document.getElementById("modos").scrollIntoView({
    behavior: "smooth"
  });
}