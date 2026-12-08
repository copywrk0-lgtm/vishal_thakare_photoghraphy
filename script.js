// Edit these titles whenever Vishal supplies the final film names.
const FILM_TITLES = [
  "Film 01", "Film 02", "Film 03", "Film 04",
  "Film 05", "Film 06", "Film 07", "Film 08"
];

// Add a verified WhatsApp number (digits only) and/or email when supplied.
const SITE_CONFIG = { whatsappNumber: "", email: "" };
const INSTAGRAM_DM = "https://ig.me/m/vishal_thakare_photography";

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

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Film titles are intentionally kept in one editable array above.
document.querySelectorAll(".film-card").forEach((card, index) => {
  const title = FILM_TITLES[index] || ("Film " + String(index + 1).padStart(2, "0"));
  const heading = card.querySelector(".film-meta h3");
  const video = card.querySelector("video");
  if (heading) heading.textContent = title;
  if (video) {
    video.setAttribute("aria-label", "Vishal Thakare " + title);
    const frame = card.querySelector(".film-video-frame");
    const sizeCardToVideo = () => {
      if (!video.videoWidth || !video.videoHeight || !frame) return;
      const ratio = video.videoWidth / video.videoHeight;
      frame.style.aspectRatio = video.videoWidth + " / " + video.videoHeight;
      const mediaHeight = frame.getBoundingClientRect().height;
      card.style.width = Math.round(mediaHeight * ratio) + "px";
    };
    video.addEventListener("loadedmetadata", sizeCardToVideo, { once: true });
    if (video.readyState >= 1) sizeCardToVideo();
    window.addEventListener("resize", sizeCardToVideo);
  }
});

const form = document.getElementById("enquiry-form");
const status = document.getElementById("form-status");
const whatsappFloat = document.getElementById("whatsapp-float");
const directWhatsApp = document.getElementById("direct-whatsapp");
const directEmail = document.getElementById("direct-email");
const validNumber = /^\d{10,15}$/.test(SITE_CONFIG.whatsappNumber);
const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(SITE_CONFIG.email);

if (validNumber) {
  const url = "https://wa.me/" + SITE_CONFIG.whatsappNumber;
  if (directWhatsApp) {
    directWhatsApp.href = url;
    directWhatsApp.textContent = "WhatsApp ↗";
  }
  if (whatsappFloat) {
    whatsappFloat.href = url;
    whatsappFloat.target = "_blank";
    whatsappFloat.rel = "noopener noreferrer";
    whatsappFloat.setAttribute("aria-label", "WhatsApp contact");
  }
} else {
  if (directWhatsApp) {
    directWhatsApp.href = INSTAGRAM_DM;
    directWhatsApp.textContent = "Instagram DM ↗";
    directWhatsApp.target = "_blank";
    directWhatsApp.rel = "noopener noreferrer";
  }
  if (whatsappFloat) {
    whatsappFloat.href = INSTAGRAM_DM;
    whatsappFloat.target = "_blank";
    whatsappFloat.rel = "noopener noreferrer";
    whatsappFloat.setAttribute("aria-label", "Message on Instagram");
  }
}

if (directEmail) {
  if (validEmail) directEmail.href = "mailto:" + SITE_CONFIG.email;
  else directEmail.hidden = true;
}

form?.addEventListener("submit", event => {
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

  if (validNumber) {
    actions.push({
      label: "Open WhatsApp",
      url: "https://wa.me/" + SITE_CONFIG.whatsappNumber + "?text=" + encoded
    });
  }
  if (validEmail) {
    actions.push({
      label: "Open email",
      url: "mailto:" + SITE_CONFIG.email + "?subject=" +
        encodeURIComponent("Photography enquiry") + "&body=" + encoded
    });
  }

  if (!actions.length) {
    status.replaceChildren();
    const note = document.createElement("span");
    note.textContent = "Your enquiry is ready. Send Vishal a message on ";
    const link = document.createElement("a");
    link.href = INSTAGRAM_DM;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Instagram DM ↗";
    status.append(note, link);
    return;
  }

  status.replaceChildren();
  status.append(document.createTextNode("Your message is ready. Choose where to send it: "));
  actions.forEach(action => {
    const link = document.createElement("a");
    link.href = action.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "contact-result";
    link.textContent = action.label + " ↗";
    status.append(link);
  });
});