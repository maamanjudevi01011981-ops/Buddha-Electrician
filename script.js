const WHATSAPP_NUMBER = "918935840391";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

function sendWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello, I want to book an electrical service.",
    `Name: ${data.get("name")}`,
    `Area / Address: ${data.get("area")}`,
    `Service: ${data.get("service")}`,
    `Work details: ${data.get("details") || "Not provided"}`
  ].join("\n");
  sendWhatsApp(message);
});

document.getElementById("careerForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello, I am interested in joining your team.",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Skill: ${data.get("skill")}`,
    `Experience / Training: ${data.get("experience") || "Not provided"}`
  ].join("\n");
  sendWhatsApp(message);
});

document.getElementById("year").textContent = new Date().getFullYear();
