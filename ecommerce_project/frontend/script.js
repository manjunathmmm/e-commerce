fetch("http://localhost:5000/products")
  .then(res => res.json())
  .then(products => {
    const div = document.getElementById("products");
    products.forEach(p => {
      const item = document.createElement("div");
      item.innerHTML = `
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <p>₹${p.price}</p>
        <button onclick="addToCart('${p._id}')">Add to Cart</button>
        <hr>
      `;
      div.appendChild(item);
    });
  });

function addToCart(productId) {
  const userId = "demoUserId";
  fetch("http://localhost:5000/cart/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, productId, quantity: 1 })
  }).then(() => alert("Added to cart!"));
}
