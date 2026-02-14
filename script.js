// ==================== SEARCH SUGGESTIONS ====================
const searchInput = document.querySelector(".input");
const searchButton = document.querySelector(".searchicon");

const suggestions = ["Mobile", "Laptop", "Shoes", "T-Shirts", "Makeup", "Books"];
const suggestionBox = document.createElement("div");
suggestionBox.className = "suggestion-box";
document.querySelector(".nav-search").appendChild(suggestionBox);

searchInput.addEventListener("input", () => {
  const input = searchInput.value.toLowerCase();
  suggestionBox.innerHTML = "";
  if (!input) return;
  const filtered = suggestions.filter(item => item.toLowerCase().startsWith(input));
  filtered.forEach(suggestion => {
    const item = document.createElement("div");
    item.className = "suggestion-item";
    item.textContent = suggestion;
    item.onclick = () => {
      searchInput.value = suggestion;
      suggestionBox.innerHTML = "";
    };
    suggestionBox.appendChild(item);
  });
});

document.addEventListener("click", e => {
  if (!e.target.classList.contains("suggestion-item")) {
    suggestionBox.innerHTML = "";
  }
});

searchButton.addEventListener("click", () => {
  const value = searchInput.value.trim();
  showToast(value ? `Searching for "${value}"...` : "Please enter something");
});

// ==================== ADD TO CART ====================
const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
const cartIcon = document.querySelector(".nav-cart");

document.querySelectorAll(".add-cart-btn").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    cartItems.push(product);
    localStorage.setItem("cart", JSON.stringify(cartItems));

    showToast(`🛒 "${product}" added to cart!`);
    animateCartIcon();
  });
});

// ==================== TOAST MESSAGE FUNCTION ====================
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 100);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ==================== CART ICON ANIMATION ====================
function animateCartIcon() {
  if (!cartIcon) return;
  cartIcon.classList.add("shake");
  setTimeout(() => cartIcon.classList.remove("shake"), 700);
}

// ==================== DARK MODE TOGGLE ====================
const toggle = document.createElement("button");
toggle.textContent = "🌙 Dark Mode";
toggle.className = "theme-toggle";
document.body.appendChild(toggle);

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  toggle.textContent = document.body.classList.contains("dark-theme")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});
