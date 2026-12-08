const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
menuButton?.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(open));
  menuButton.setAttribute("aria-label",open?"Close menu":"Open menu");
});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded","false");
  menuButton?.setAttribute("aria-label","Open menu");
}));

const year=document.getElementById("year");
if(year) year.textContent=new Date().getFullYear();

// Add Vishal's confirmed WhatsApp business number in international format.
// India example: 919876543210 (digits only, no +, spaces or dashes).
const WHATSAPP_NUMBER="ADD_NUMBER_HERE";

const slides=[...document.querySelectorAll(".hero-image")];
const currentSlide=document.getElementById("slide-current");
let activeSlide=0;
let slideTimer;
function showSlide(index){
  if(!slides.length)return;
  activeSlide=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>slide.classList.toggle("is-active",i===activeSlide));
  if(currentSlide)currentSlide.textContent=String(activeSlide+1).padStart(2,"0");
}
function restartSlideTimer(){
  window.clearInterval(slideTimer);
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    slideTimer=window.setInterval(()=>showSlide(activeSlide+1),6500);
  }
}
document.querySelectorAll("[data-slide]").forEach(button=>button.addEventListener("click",()=>{
  showSlide(activeSlide+(button.dataset.slide==="next"?1:-1));
  restartSlideTimer();
}));
restartSlideTimer();

const revealItems=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12});
  revealItems.forEach(item=>observer.observe(item));
}else{
  revealItems.forEach(item=>item.classList.add("is-visible"));
}

document.querySelectorAll(".film-card video").forEach(video=>{
  video.addEventListener("play",()=>{
    document.querySelectorAll(".film-card video").forEach(other=>{
      if(other!==video)other.pause();
    });
  });
});

const enquiryForm=document.getElementById("enquiry-form");
const formNote=document.getElementById("form-note");
enquiryForm?.addEventListener("submit",event=>{
  event.preventDefault();
  const form=new FormData(enquiryForm);
  const fields=[
    "Hello Vishal, I'd like to enquire about photography / films.",
    `Name: ${form.get("name")}`,
    `Phone: ${form.get("phone")}`,
    `Event: ${form.get("event")}`,
    `Event date: ${form.get("date")||"Not decided yet"}`,
    `Details: ${form.get("message")||"Please share more details."}`
  ];
  if(!/^\d{10,15}$/.test(WHATSAPP_NUMBER)){
    if(formNote){
      formNote.textContent="The enquiry form is ready. Vishal's confirmed WhatsApp number still needs to be added before enquiries can be sent.";
      formNote.classList.add("is-error");
    }
    return;
  }
  const url=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fields.join("\n"))}`;
  window.open(url,"_blank","noopener,noreferrer");
  if(formNote){
    formNote.textContent="WhatsApp opened with your enquiry. Review it there and tap Send.";
    formNote.classList.remove("is-error");
  }
});