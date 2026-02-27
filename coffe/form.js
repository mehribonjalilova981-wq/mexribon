let backed = document.getElementById("backed");

function drawbacked() {
    let carShop = JSON.parse(localStorage.getItem("cofes")) || [];
    backed.innerHTML = "";

    carShop.forEach(item => {
        backed.innerHTML += `
        <div class="cart-item">
            <div class="coffee-thumb">
                <img class="kofeImg" src="./images/${item.img || "kofe.jpg"}" alt="">
            </div>
            <div class="item-info">
                <div class="item-name">${item.name || "Expresso Tradicional"}</div>
                <div class="qty">
                    <button>−</button>
                    <div class="count">${item.count || 1}</div>
                    <button>+</button>
                </div>
            </div>
            <div class="price">R$ ${item.price || "9,90"}</div>
        </div>
        `;
    });
}

drawbacked();
