const grid = document.getElementById("grid");
const statusEl = document.getElementById("status");

function showProducts(products) {
  grid.innerHTML = products.map((p) => `
    <div class="card">
      <img src="${p.thumbnail}" alt="${p.title}">
      <div class="title">${p.title}</div>

      <div class="meta">
        <div><b>Brand:</b> ${p.brand ?? "N/A"}</div>
        <div><b>Category:</b> ${p.category}</div>
        <div><b>Info:</b> ${p.description}</div>
      </div>

      <div class="price">Price: $${p.price}</div>
    </div>
  `).join("");
}

async function loadProducts() {
  try {
    const response = await fetch("https://dummyjson.com/products?limit=20");

    if (!response.ok) {
      throw new Error("API Error: " + response.status);
    }

    const data = await response.json();

    showProducts(data.products);
    statusEl.textContent = "";
  } catch (error) {
    console.error(error);
    statusEl.textContent = "Error: " + error.message;
  }
}

loadProducts();