const revealElements = document.querySelectorAll(".reveal");
const siteHeader = document.querySelector(".site-header");
const tickerText = document.getElementById("tickerText");

const onReveal = () => {
  const trigger = window.innerHeight * 0.92;
  revealElements.forEach((element) => {
    const top = element.getBoundingClientRect().top;
    if (top < trigger) element.classList.add("is-visible");
  });

  if (siteHeader) {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 16);
  }
};

window.addEventListener("scroll", onReveal, { passive: true });
window.addEventListener("load", onReveal);

const tickerMessages = [
  { title: "+47 ordini completati", meta: "Summer Festival · Area VIP" },
  { title: "Picco rilevato", meta: "Food Court · 19:40 - 20:10" },
  { title: "+23% conversione", meta: "Rock Fest · Gate Nord" },
  { title: "Attesa ridotta", meta: "Bar A · -60% tempo medio" },
];

if (tickerText) {
  let index = 0;
  setInterval(() => {
    index = (index + 1) % tickerMessages.length;
    tickerText.innerHTML = `<strong>${tickerMessages[index].title}</strong>${tickerMessages[index].meta}`;
  }, 4200);
}

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      formStatus.textContent = "Per favore completa i campi obbligatori prima di inviare.";
      formStatus.style.color = "#ffb8b8";
      return;
    }

    formStatus.textContent = "Grazie! Richiesta ricevuta. Ti ricontattiamo al piu presto.";
    formStatus.style.color = "#9df0bb";
    contactForm.reset();
  });
}
