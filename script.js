// ORDER SETTINGS
// Option A (best): create a free form at formspree.io with the owner's email,
// then paste the form link here, e.g. "https://formspree.io/f/abcdwxyz".
const FORM_ENDPOINT = "";
// Option B (backup): the owner's email. Used only if FORM_ENDPOINT is empty.
const ORDER_EMAIL = "";

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Product filter buttons
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".card");

chips.forEach((chip) =>
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const filter = chip.dataset.filter;
    cards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.cat !== filter;
    });
  })
);

// Order form
const form = document.getElementById("order-form");
const msg = document.getElementById("form-msg");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const item = form.item.value;
  const qty = form.quantity.value;
  const date = form.date.value;
  const notes = form.notes.value.trim();

  if (!name || !phone || !item || !qty) {
    msg.textContent = "Please fill in your name, phone number, item and quantity.";
    return;
  }

  if (FORM_ENDPOINT) {
    msg.textContent = "Sending your order...";
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (response.ok) {
        form.reset();
        msg.textContent = "Thank you! Your order has been sent. Nidhi will contact you to confirm it.";
      } else {
        msg.textContent = "Sorry, your order could not be sent. Please try again.";
      }
    } catch (error) {
      msg.textContent = "Sorry, your order could not be sent. Check your internet and try again.";
    }
  } else if (ORDER_EMAIL) {
    const body = `Name: ${name}\nPhone: ${phone}\nItem: ${item}\nQuantity: ${qty}\nNeeded on: ${date || "not given"}\nNotes: ${notes || "none"}`;
    msg.textContent = "Opening your email app to send the order...";
    window.location.href = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent("New order from " + name)}&body=${encodeURIComponent(body)}`;
  } else {
    msg.textContent = "The order form is not connected yet. Please add the owner's email in script.js.";
  }
});
