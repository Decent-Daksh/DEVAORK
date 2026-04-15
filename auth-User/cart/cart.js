document.addEventListener("click", (e) => {
  
  const card = e.target.closest(".card");
  if (!card) return; // Exit if no card is found (prevents errors)
  const productId = card.id; // Get the product ID from the `.card` element
  
  // Check if the clicked element is a decrease button
  if (e.target.classList.contains("decrease-quantity")) {

    const quantityInput = card.querySelector(".quantity-container");
    let currentValue = parseInt(quantityInput.value);
    if (currentValue > 1) {
      quantityInput.value = currentValue - 1;
      updatecart(productId, -1);
    }
  }

  // Check if the clicked element is an increase button
  if (e.target.classList.contains("increase-quantity")) {
    const quantityInput = card.querySelector(".quantity-container");
    let currentValue = parseInt(quantityInput.value);
    quantityInput.value = currentValue + 1;
    updatecart(productId, 1);
  }

  // Check if the clicked element is a remove button
  if (e.target.textContent === "Remove") {
    card.remove();
    removeItem(productId);
  }
});

// Prevent invalid input values
document.addEventListener("input", (e) => {
  if (e.target.classList.contains("quantity-container")) {
    let value = parseInt(e.target.value);
    if (isNaN(value) || value < 1) {
      e.target.value = 1;
    }
  }
});


//fetching the cart items
async function fetchCartItems() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/cart/getcartitems",
      {
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("devaork-authtoken"),
        },
      }
    );
    if (response.status === 200) {
      const data = await response.json();
      let total = 0;
      let no_of_items = 0;
      for (i = 0; i < data.products.length; i++) {
        const product = data.products[i];

        total += product.discount_price * data.quantity[i];
        no_of_items += data.quantity[i];

        const stock =
          product.stock > product.threshold ? "In Stock" : "Out of Stock";

        document.getElementById("cart-items").innerHTML += `
            <div class="card" id="${product._id}">
                <div id="item-image">
                    <img src="Product-Images/microphone/TTStar Lavalier Microphone.jpeg">
                </div>
                <div class="item-description">
                    <p>${product.name}</p>
                    <strong title="Brand" class="Brand">${
                      product.brand
                    }</strong>  
                    <div class="prices">
                        <span class="discount_price">$${product.discount_price.toFixed(
                          2
                        )}</span>
                        <small class="original_price">$${product.original_price.toFixed(
                          2
                        )}</small>
                    </div>
                    <span class="stock">${stock}</span>
                    <span class="rating">rating: 4.5</span>
                    <div class="quantity">
                        <button class="decrease-quantity">-</button>
                        <input type="number" name="quantity" value="${data.quantity[i]}" class="quantity-container">
                        <button class="increase-quantity">+</button>
                    </div>
                </div>
                <div class="item-button">
                    <button>Order now</button>
                    <button>View item</button>
                    <button>Remove</button>
                </div>
            </div>
        `;
      }
      document.getElementById(
        "total-unique-items"
      ).innerHTML = `Item: ${no_of_items}`;
      document.getElementById("total-balance").innerHTML = `Total: $${total}`;
    } else {
      alert("somthing is wrong " + response.status);
    }
  } catch (error) {
    console.error("Error fetching cart items:", error);
    alert("somthing went wrong " + error);
  }
}
fetchCartItems();

async function updatecart(productId, quantity) {
  try {
    await fetch("http://localhost:5000/api/cart/addtocart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem("devaork-authtoken"),
      },
      body: JSON.stringify({ productId, quantity }),
    });
  } catch (error) {
    console.error("Error adding to cart:", error);
    alert("somthing went wrong " + error);
  }
}

async function removeItem(productId) {
  try {
    await fetch("http://localhost:5000/api/cart/removecartitems", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem("devaork-authtoken"),
      },
      body: JSON.stringify({ productId }),
    });
  } catch (error) {
    console.error("Error removing item from cart:", error);
    alert("somthing went wrong " + error);
  }
}