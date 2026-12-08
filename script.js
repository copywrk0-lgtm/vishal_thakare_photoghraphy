// Edit these titles whenever Vishal supplies the final film names.
const FILM_TITLES = [
  "Film 01", "Film 02", "Film 03", "Film 04",
  "Film 05", "Film 06", "Film 07", "Film 08"
];

// Add a verified WhatsApp number (digits only) and/or email when supplied.
const SITE_CONFIG = { whatsappNumber: "918975797782", email: "" };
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
const floatingWhatsApp = document.getElementById("floating-whatsapp");
const floatingContact = document.getElementById("floating-contact");
const enquirySection = document.getElementById("enquiry");
const directWhatsApp = document.getElementById("direct-whatsapp");
const directEmail = document.getElementById("direct-email");
const validNumber = /^\d{10,15}$/.test(SITE_CONFIG.whatsappNumber);
const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(SITE_CONFIG.email);

function buildEnquiryMessage() {
  const data = form ? new FormData(form) : new FormData();
  return [
    "Hello Vishal, I'd like to enquire about photography / films.",
    "Name: " + (data.get("name") || "Not provided"),
    "Wedding date: " + (data.get("date") || "Not decided yet"),
    "Location: " + (data.get("location") || "Not decided yet"),
    "Service: " + (data.get("service") || "Not selected"),
    "Plans: " + (data.get("message") || "I'd love to know more.")
  ].join("\n");
}

function whatsappEnquiryUrl() {
  return "https://wa.me/" + SITE_CONFIG.whatsappNumber +
    "?text=" + encodeURIComponent(buildEnquiryMessage());
}

[directWhatsApp].forEach(link => {
  if (!link || !validNumber) return;
  link.href = whatsappEnquiryUrl();
  link.addEventListener("click", () => {
    link.href = whatsappEnquiryUrl();
  });
});

const quickWhatsAppMessage = "Hi Vishal, I found your website and would like to talk about my wedding.";
if (floatingWhatsApp && validNumber) {
  floatingWhatsApp.href = "https://wa.me/" + SITE_CONFIG.whatsappNumber +
    "?text=" + encodeURIComponent(quickWhatsAppMessage);
}

if (floatingContact && enquirySection && "IntersectionObserver" in window) {
  const enquiryForm = enquirySection.querySelector(".enquiry-form");
  const updateFloatingContact = () => {
    if (!enquiryForm) {
      floatingContact.classList.remove("is-hidden");
      return;
    }

    const floatingRect = floatingContact.getBoundingClientRect();
    const formControls = enquiryForm.querySelectorAll("input, select, textarea");
    const overlapsFormControl = Array.from(formControls).some(control => {
      const rect = control.getBoundingClientRect();
      const visible = rect.width > 0 && rect.height > 0 &&
        rect.bottom > 0 && rect.top < window.innerHeight;
      return visible &&
        rect.right > floatingRect.left &&
        rect.left < floatingRect.right &&
        rect.bottom > floatingRect.top &&
        rect.top < floatingRect.bottom;
    });

    floatingContact.classList.toggle("is-hidden", overlapsFormControl);
  };

  const enquiryObserver = new IntersectionObserver(updateFloatingContact, {
    threshold: 0
  });
  enquiryObserver.observe(enquiryForm || enquirySection);
  window.addEventListener("scroll", updateFloatingContact, { passive: true });
  window.addEventListener("resize", updateFloatingContact);
  updateFloatingContact();
}

if (directEmail) {
  if (validEmail) directEmail.href = "mailto:" + SITE_CONFIG.email;
  else directEmail.hidden = true;
}

form?.addEventListener("submit", event => {
  event.preventDefault();
  if (validNumber) {
    status.replaceChildren();
    const link = document.createElement("a");
    link.href = whatsappEnquiryUrl();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "contact-result";
    link.textContent = "Open WhatsApp ↗";
    status.append(document.createTextNode("Your message is ready: "), link);
    return;
  }

  status.replaceChildren();
  const note = document.createElement("span");
  note.textContent = "Your enquiry is ready. Send Vishal a message on ";
  const link = document.createElement("a");
  link.href = INSTAGRAM_DM;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Instagram DM ↗";
  status.append(note, link);
});
