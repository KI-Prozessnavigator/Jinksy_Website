const contactForm = document.getElementById("contactForm");
const contactSuccess = document.getElementById("contactSuccess");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    if (this.action.includes("PLATZHALTER")) {
      event.preventDefault();
      if (contactSuccess) {
        contactSuccess.hidden = false;
      }
      const button = this.querySelector('button[type="submit"]');
      if (button) {
        button.textContent = "Gesendet ✓";
        button.disabled = true;
      }
    }
  });
}
