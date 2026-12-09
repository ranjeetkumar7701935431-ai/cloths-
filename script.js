const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");
let cartItems = 0;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

// Add products to the demo shopping bag.
document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = cartItems;
    showToast(`${button.dataset.name} added to your bag.`);
  });
});

// Filter the product grid.
document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((item) => {
      item.classList.toggle("active", item === button);
    });
    document.querySelectorAll(".product-card").forEach((card) => {
      card.hidden = selected !== "All" && card.dataset.category !== selected;
    });
  });
});

// Collection cards select the matching shop filter.
document.querySelectorAll("[data-filter-link]").forEach((link) => {
  link.addEventListener("click", () => {
    const category = link.dataset.filterLink;
    const filterButton = document.querySelector(`.filter-btn[data-filter="${category}"]`);
    if (filterButton) filterButton.click();
  });
});

// Mobile navigation.
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

// Demo bag interaction: this is a front-end sample, not a checkout system.
document.getElementById("cartButton").addEventListener("click", () => {
  showToast(cartItems ? `Your bag has ${cartItems} item${cartItems === 1 ? "" : "s"}.` : "Your bag is currently empty.");
});

// Newsletter form feedback (no email is sent or stored).
document.getElementById("newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("email");
  document.getElementById("newsletterMessage").textContent =
    `Thanks — ${email.value} has been added to this demo signup.`;
  email.value = "";
});
