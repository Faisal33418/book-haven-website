document.addEventListener("DOMContentLoaded", () => {

  // ===== Utility Functions for Cart =====
  function getCartFromSession() {
    const cart = sessionStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
  }

  function saveCartToSession(cart) {
    sessionStorage.setItem("cart", JSON.stringify(cart));
  }

  // ===== Subscribe Feature =====
  const subscribeForm = document.querySelector("footer form");
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.querySelector("#email");
      if (emailInput && emailInput.value.trim() !== "") {
        alert("Thank you for subscribing");
        emailInput.value = "";
      }
    });
  }

  // ===== Contact Form Feature with localStorage =====
  const contactForm = document.querySelector("form");
  if (contactForm && document.title.includes("About")) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.querySelector("#name").value.trim();
      const email = document.querySelector("#email").value.trim();
      const message = document.querySelector("#message").value.trim();

      if (name && email && message) {
        const submission = {
          name,
          email,
          message,
          date: new Date().toLocaleString()
        };

        let feedbacks = JSON.parse(localStorage.getItem("feedback")) || [];
        feedbacks.push(submission);
        localStorage.setItem("feedback", JSON.stringify(feedbacks));

        alert("Thank you for your message");
        contactForm.reset();
      }
    });
  }

  // ===== Gallery Page Cart Logic =====
  if (document.title.includes("Gallery")) {
    const addButtons = document.querySelectorAll(".add-to-cart");
    const viewCartBtn = document.getElementById("view-cart");
    const clearCartBtn = document.getElementById("clear-cart");
    const processOrderBtn = document.getElementById("process-order");
    const cartModal = document.getElementById("cart-modal");
    const cartItemsList = document.getElementById("cart-items");

    // --- Add to Cart ---
    addButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const bookTitle = btn.parentElement.querySelector("h3").textContent;
        const cart = getCartFromSession();
        cart.push(bookTitle);
        saveCartToSession(cart);
        alert("Item added to the cart");
      });
    });

    // --- View Cart ---
    viewCartBtn.addEventListener("click", () => {
      const cart = getCartFromSession();
      cartItemsList.innerHTML = ""; // Clear previous items
      if (cart.length === 0) {
        alert("Cart is empty");
        cartModal.style.display = "none";
      } else {
        cart.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          cartItemsList.appendChild(li);
        });
        cartModal.style.display = "block"; // Show cart
      }
    });

    // --- Clear Cart ---
    clearCartBtn.addEventListener("click", () => {
      const cart = getCartFromSession();
      if (cart.length === 0) {
        alert("No items to clear");
      } else {
        sessionStorage.removeItem("cart");
        cartItemsList.innerHTML = "";
        alert("Cart cleared");
        cartModal.style.display = "none";
      }
    });

    // --- Process Order ---
    processOrderBtn.addEventListener("click", () => {
      const cart = getCartFromSession();
      if (cart.length === 0) {
        alert("Cart is empty");
      } else {
        alert("Thank you for your order");
        sessionStorage.removeItem("cart");
        cartItemsList.innerHTML = "";
        cartModal.style.display = "none";
      }
    });
  }

});
