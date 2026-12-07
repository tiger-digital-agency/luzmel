// Configure aqui o WhatsApp da empresa no formato: 55 + DDD + número, somente dígitos.
const WHATSAPP_NUMBER = "5537991291596";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const ambiente = document.getElementById("ambiente").value;
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !ambiente) {
    alert("Preencha seu nome e escolha o ambiente para continuar.");
    return;
  }

  const texto = `Olá! Meu nome é ${nome}. Tenho interesse em um projeto de interiores para: ${ambiente}.${mensagem ? `\n\nUm pouco sobre minha ideia: ${mensagem}` : ""}`;
  if (!WHATSAPP_NUMBER) {
    alert("A mensagem está pronta! Para ativar o envio, configure o número de WhatsApp da Luzmel no arquivo script.js.");
    return;
  }

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
