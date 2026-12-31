let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartBody = document.getElementById("cartBody");
const grandTotal = document.getElementById("grandTotal");

function displayCart() {
    cartBody.innerHTML = "";
    let subtotal = 0;

    if (cart.length === 0) {
        cartBody.innerHTML = `
        <tr>
            <td colspan="7" class="text-center text-danger">
                Cart is Empty
            </td>
        </tr>
        `;
        grandTotal.innerText = "0";
        return;
    }

    cart.forEach((item, index) => {
        let total = item.price * item.quantity;
        subtotal += total;

        cartBody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.name}</td>
            <td>${item.category}</td>
            <td>₹${item.price}</td>
            <td>
                <button class="btn btn-success btn-sm" onclick="decreaseQuantity(${index})">-</button>
                <span class="mx-2">${item.quantity}</span>
                <button class="btn btn-success btn-sm" onclick="increaseQuantity(${index})">+</button>
            </td>
            <td>₹${total}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">Remove</button>
            </td>
        </tr>
        `;
    });

    let delivery = 500;
    let handling = 100;
    grandTotal.innerText = subtotal + delivery + handling;
}

function increaseQuantity(index) {
    cart[index].quantity++;
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function removeItem(index) {
    if (confirm("Are you sure you want to remove this item?")) {
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
    }
}

displayCart();