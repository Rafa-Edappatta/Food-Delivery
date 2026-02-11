const menuItems = [
  { id: 1, name: "Pepperoni Pizza", price: 12, category: "pizza", img: "https://source.unsplash.com/300x200/?pepperoni" },
  { id: 2, name: "Cheese Burger", price: 10, category: "burger", img: "https://source.unsplash.com/300x200/?burger" },
  { id: 3, name: "Veggie Pizza", price: 11, category: "pizza", img: "https://source.unsplash.com/300x200/?veggie-pizza" },
  { id: 4, name: "Coke", price: 3, category: "drink", img: "https://source.unsplash.com/300x200/?cola" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const menuGrid = document.getElementById("menuGrid");
const cartSidebar = document.getElementById("cartSidebar");
const cartItemsDiv = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

// Display Menu
function displayMenu(items) {
  menuGrid.innerHTML = "";
  items.forEach(item => {
    menuGrid.innerHTML += `
      <div class="card">
        <img src="${item.img}">
        <h3>${item.name}</h3>
        <p>$${item.price}</p>
        <button onclick="addToCart(${item.id})">Add to Cart</button>
      </div>
    `;
  });
}

displayMenu(menuItems);

// Filter
function filterMenu(category) {
  if (category === "all") displayMenu(menuItems);
  else displayMenu(menuItems.filter(item => item.category === category));
}

// Add to Cart
function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  const existing = cart.find(i => i.id === id);

  if (existing) existing.quantity++;
  else cart.push({ ...item, quantity: 1 });

  updateCart();
}

// Update Cart
function updateCart() {
  cartItemsDiv.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    count += item.quantity;

    cartItemsDiv.innerHTML += `
      <div>
        <p>${item.name} (${item.quantity})</p>
        <button onclick="changeQty(${item.id},1)">+</button>
        <button onclick="changeQty(${item.id},-1)">-</button>
        <button onclick="removeItem(${item.id})">Remove</button>
      </div>
    `;
  });

  cartTotal.textContent = total;
  cartCount.textContent = count;

  localStorage.setItem("cart", JSON.stringify(cart));
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  item.quantity += delta;
  if (item.quantity <= 0) removeItem(id);
  updateCart();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

// Toggle Cart
document.getElementById("cartBtn").addEventListener("click", () => {
  cartSidebar.classList.toggle("active");
});

// Hamburger
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("active");
});

// Scroll to Menu
function scrollToMenu() {
  document.getElementById("menu").scrollIntoView();
}

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (!name || !email || !message) {
    document.getElementById("formMessage").textContent = "Please fill all fields.";
    return;
  }

  document.getElementById("formMessage").textContent = "Message sent successfully!";
  this.reset();
});

updateCart();

