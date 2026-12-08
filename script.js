// Replace these values with contact details and real YouTube video IDs supplied by Vishal.
const SITE_CONFIG = {
  whatsappNumber: "", // India format: 91XXXXXXXXXX (digits only)
  email: "",
  youtubeFilms: [
    { title: "Wedding story 01", category: "Wedding film", videoId: "" },
    { title: "Wedding story 02", category: "Wedding film", videoId: "" },
    { title: "A story before forever", category: "Pre-wedding film", videoId: "" }
  ]
};

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation");
}));
document.getElementById("year").textContent = new Date().getFullYear();

// Only create a YouTube iframe after a visitor chooses a film.
const filmCards = document.querySelectorAll(".film-card");
filmCards.forEach((card, index) => {
  const film = SITE_CONFIG.youtubeFilms[index];
  if (!film) return;
  const frame = card.querySelector(".film-frame");
  const metaTitle = card.querySelector(".film-meta h3");
  const category = card.querySelector(".film-meta .eyebrow");
  if (metaTitle) metaTitle.textContent = film.title;
  if (category) category.textContent = film.category;
  if (!film.videoId) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "film-load";
  button.setAttribute("aria-label", "Play " + film.title);
  button.innerHTML = '<span class="placeholder-icon" aria-hidden="true">▶</span><span class="placeholder-title">Play film</span>';
  button.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.className = "film-player";
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(film.videoId) + "?autoplay=1&rel=0";
    iframe.title = film.title;
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    frame.replaceChildren(iframe);
  }, { once: true });
  frame.append(button);
});

// Build both prefilled contact routes locally; no form data is sent to a server.
const form = document.getElementById("enquiry-form");
const status = document.getElementById("form-status");
const whatsappFloat = document.getElementById("whatsapp-float");
const directWhatsApp = document.getElementById("direct-whatsapp");
const directEmail = document.getElementById("direct-email");
const validNumber = /^\d{10,15}$/.test(SITE_CONFIG.whatsappNumber);
const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(SITE_CONFIG.email);
if (validNumber) {
  const url = "https://wa.me/" + SITE_CONFIG.whatsappNumber;
  directWhatsApp.href = url;
  directWhatsApp.classList.remove("is-unconfigured");
  whatsappFloat.href = url;
  whatsappFloat.classList.remove("is-unconfigured");
} else {
  directWhatsApp.href = "#enquiry";
  whatsappFloat.href = "#enquiry";
}
if (validEmail) directEmail.href = "mailto:" + SITE_CONFIG.email;
else directEmail.href = "#enquiry";

form.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const message = [
    "Hello Vishal, I'd like to enquire about photography / films.",
    "Name: " + (data.get("name") || ""),
    "Event date: " + (data.get("date") || "Not decided yet"),
    "Service: " + (data.get("service") || ""),
    "Location: " + (data.get("location") || "Not decided yet"),
    "Message: " + (data.get("message") || "Please share more details.")
  ].join("\n");
  const encoded = encodeURIComponent(message);
  const actions = [];
  if (validNumber) actions.push({ label: "Open WhatsApp", url: "https://wa.me/" + SITE_CONFIG.whatsappNumber + "?text=" + encoded });
  if (validEmail) actions.push({ label: "Open email", url: "mailto:" + SITE_CONFIG.email + "?subject=" + encodeURIComponent("Photography enquiry") + "&body=" + encoded });
  if (!actions.length) {
    status.textContent = "The enquiry is ready, but Vishal's verified WhatsApp number and email are not configured yet. Add them in script.js to activate sending.";
    return;
  }
  status.replaceChildren();
  actions.forEach(action => {
    const link = document.createElement("a");
    link.href = action.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "contact-result";
    link.textContent = action.label + " ↗";
    status.append(link);
  });
  status.prepend(document.createTextNode("Your message is ready. Choose where to send it: "));
});
