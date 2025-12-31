fetch("/products")
.then(res => res.json())
.then(data => {
    const productsDiv = document.getElementById("products");

    data.forEach(p => {
        productsDiv.innerHTML += `
            <div class="card">
                <img src="${p.image}">
                <h3>${p.name}</h3>
                <p>৳ ${p.price}</p>
                <button>Add to Cart</button>
            </div>
        `;
    });
});
