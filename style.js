
document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Menü schließen" : "Menü öffnen"
      );
    });

    // Menü nach Klick auf einen Navigationslink schließen
    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Menü öffnen");
      });
    });

    // Menü schließen, wenn außerhalb geklickt wird
    document.addEventListener("click", event => {
      if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Menü öffnen");
      }
    });
  }

  // Aktuelles Jahr automatisch einsetzen
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Kontakt-Demo
  const contactButton = document.getElementById("contactButton");

  if (contactButton) {
    contactButton.addEventListener("click", event => {
      event.preventDefault();

      alert(
        "Dies ist ein kostenloser Designentwurf von VANTA Digital Studio. " +
        "Die Kontaktdaten sind noch Platzhalter."
      );
    });
  }
});
