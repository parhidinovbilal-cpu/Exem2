const block = document.getElementById("block");
const API = "https://dummyjson.com/products";

async function fetchProducts() {
    const response = await fetch(API);
    const data = await response.json();
    
    block.innerHTML = "";

    data.products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        const brandName = product.brand || "Essence";

        card.innerHTML = `<div class="product-image-wrapper">
                <img class="product-image" src="${product.thumbnail}" alt="${product.title}">
            </div>
            <button class="buy-btn">ADD TO CART</button>
            <div class="product-info">
                <h3 class="product-title">${brandName}</h3>
                <p class="product-category">${product.category}</p>
                <span class="product-price">${product.price}</span>
            </div>`;

        block.appendChild(card);
    });
}

fetchProducts();

