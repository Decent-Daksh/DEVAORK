//function to adding the product to the cart
async function addtocart(productId) {
  if(!localStorage.getItem("devaork-authtoken")){
    alert("Please login to add items to cart!");
    return
  }
  const quantity = 1;
  try {
    const response = await fetch("http://localhost:5000/api/cart/addtocart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem("devaork-authtoken"),
      },
      body: JSON.stringify({ productId, quantity }),
    });
    if (response.status === 201) {
      alert("Item added to cart successfully!");
    } else {
      alert("somthing is wrong " + response.status);
    }
  } catch (error) {
    console.error("Error adding to cart:", error);
    alert("somthing went wrong " + error);
  }
}

//adding the click event to all dynaminally created add to cart buttons
document.addEventListener("click", function (e) {
  if (e.target && e.target.classList.contains("product_btn")) {
    addtocart(e.target.id);
  }
});