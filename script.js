function showCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let items = document.getElementById("cartItems");
    let total = 0;

    items.innerHTML = "";

    cart.forEach(function(item) {
        items.innerHTML += "<p>" + item.name + " - $" + item.price + "</p>";
        total += item.price;
    });

    document.getElementById("total").innerHTML = "Total: $" + total;
}

function resetCart() {
    localStorage.removeItem("cart");
    showCart();
    alert("Cart has been reset!");
}