// cart count variable
let cartCount = 0;
let totalPrice = 0;

// select all buttons
const cartButtons = document.querySelectorAll(".add-to-cart");
const cartCountSpan = document.getElementById("cart-count");

// cart elements
const cartContainer = document.getElementById("cart-container");
const cartList = document.getElementById("cart-list");
const totalSpan = document.getElementById("total"); 

// ✅ Toggle cart when clicking the "🛒Cart"
cartCountSpan.addEventListener("click", () => {
  cartContainer.classList.toggle("show");
});

// add click event to each button
cartButtons.forEach(button => {
  button.addEventListener("click", () => {
    cartCount++; 
    cartCountSpan.textContent = `🛒Cart (${cartCount})`; 

    const product = button.parentElement;
    const productName = product.querySelector("h3").textContent;
    const productPrice = parseFloat(button.getAttribute("data-price")); 

    totalPrice += productPrice;

    // create cart item
    const li = document.createElement("li");
    li.innerHTML = `
      ${productName} - $${productPrice.toFixed(2)} 
      <button class="remove-btn">✖</button>
    `;

    // remove functionality
    li.querySelector(".remove-btn").addEventListener("click", () => {
      li.remove();
      cartCount--;
      totalPrice -= productPrice;
      cartCountSpan.textContent = `🛒Cart (${cartCount})`;
      totalSpan.textContent = totalPrice.toFixed(2);
    });

    cartList.appendChild(li);
    totalSpan.textContent = totalPrice.toFixed(2);

    // ✅ Auto open cart when adding
    cartContainer.classList.add("show");
  });
});

// Search functionality
const searchBar = document.getElementById("search-bar");
const products = document.querySelectorAll("#products .item");

searchBar.addEventListener("input", function () {
  let text = searchBar.value.toLowerCase();

  products.forEach(function (product) {
    let name = product.querySelector("h3").textContent.toLowerCase();
    product.style.display = name.includes(text) ? "block" : "none";
  });
});

// Menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
