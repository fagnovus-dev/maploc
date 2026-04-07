const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);
revealEls.forEach((el) => io.observe(el));
let userType = "user";
function setType(type) {
  userType = type;
  const btnUser = document.getElementById("btn-user");
  const btnPro = document.getElementById("btn-pro");
  const serviceGroup = document.getElementById("service-group");
  const submitText = document.getElementById("submit-text");
  if (type === "pro") {
    btnUser.classList.remove("active");
    btnPro.classList.add("active");
    btnUser.setAttribute("aria-pressed", "false");
    btnPro.setAttribute("aria-pressed", "true");
    serviceGroup.style.display = "block";
    submitText.textContent = "Registrarme como profesional →";
  } else {
    btnPro.classList.remove("active");
    btnUser.classList.add("active");
    btnPro.setAttribute("aria-pressed", "false");
    btnUser.setAttribute("aria-pressed", "true");
    serviceGroup.style.display = "none";
    submitText.textContent = "Quiero acceso anticipado →";
  }
}
document.getElementById("soy-profesional")?.addEventListener("click", (e) => {
  e.preventDefault();
  setType("pro");
  document.getElementById("registro").scrollIntoView({ behavior: "smooth" });
});
function handleSubmit() {
  const name = document.getElementById("name-input").value.trim();
  const email = document.getElementById("email-input").value.trim();
  if (!name || !email || !email.includes("@")) {
    alert("Por favor completa tu nombre y correo electrónico.");
    return;
  }
  document.getElementById("form-container").style.display = "none";
  document.getElementById("success-msg").style.display = "block";
}

(function () {
  // Fecha objetivo: 30 de abril de 2026 a las 00:00:00 (cambiable según expectativa)
  // Usamos horario local de México (CDMX). Si deseas ajustar fecha, modifica la variable.
  const targetDate = new Date(2026, 3, 30, 0, 0, 0); // Nota: mes 3 = abril (0-index)

  function updateCountdown() {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      // Si la fecha ya pasó, mostrar un mensaje de lanzamiento inminente
      document.getElementById("days").innerHTML = "00";
      document.getElementById("hours").innerHTML = "00";
      document.getElementById("minutes").innerHTML = "00";
      document.getElementById("seconds").innerHTML = "00";
      const countdownDiv = document.querySelector(".countdown-message");
      if (countdownDiv)
        countdownDiv.innerHTML =
          '<i class="fas fa-rocket" style="margin-right:8px;"></i> ¡MapLoc ya está disponible! Pronto abriremos el acceso.';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    document.getElementById("days").innerHTML = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerHTML =
      hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerHTML =
      minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerHTML =
      seconds < 10 ? "0" + seconds : seconds;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
})();
