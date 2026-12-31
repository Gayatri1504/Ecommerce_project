let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let editIndex = -1;

const form = document.getElementById("productForm");
const productList = document.getElementById("productList");
const cartCount = document.getElementById("cartCount");


function updateCartCount() {
    cartCount.innerText = cart.length;
}
function displayProducts() {
    productList.innerHTML = "";
    products.forEach((product, index) => {
        productList.innerHTML += `
        <div class="col-md-4 mb-4">
            <div class="product-card">
                <h4>${product.name}</h4>
                <p><strong>Category :</strong> ${product.category}</p>
                <p><strong>Price :</strong> ₹${product.price}</p>
                <p><strong>Quantity :</strong> ${product.quantity}</p>
                <div class="card-buttons">

                    <button class="btn btn-primary"
                        onclick="editProduct(${index})">
                        Edit
                    </button>

                    <button class="btn btn-danger"
                        onclick="deleteProduct(${index})">
                        Delete
                    </button>

                    <button class="btn btn-warning"
                        onclick="addToCart(${index})">
                        Add To Cart
                    </button>
                </div>
            </div>
        </div>
        `;
    });

}

function editProduct(index){
    editIndex = index;

    document.getElementById("productName").value = products[index].name;
    document.getElementById("category").value = products[index].category;
    document.getElementById("price").value = products[index].price;
    document.getElementById("quantity").value = products[index].quantity;

    document.getElementById("addBtn").innerText = "Update Product";

}

form.addEventListener("submit", function(e){
    e.preventDefault();
    let product = {
        name: document.getElementById("productName").value,
        category: document.getElementById("category").value,
        price: Number(document.getElementById("price").value),
        quantity: Number(document.getElementById("quantity").value)
    };
    if(editIndex === -1){
        products.push(product);
    }else{
        products[editIndex] = product;
        editIndex = -1;
        document.getElementById("addBtn").innerText = "Add Product";
    }
    localStorage.setItem("products", JSON.stringify(products));
    form.reset();
    displayProducts();
});
function deleteProduct(index){
    if(confirm("Are you sure you want to delete this product?")){
        products.splice(index,1);
        localStorage.setItem("products", JSON.stringify(products));
        displayProducts();
    }
}
function addToCart(index){

    let item = {
        name: products[index].name,
        category: products[index].category,
        price: Number(products[index].price),
        quantity: 1

    };

    // Check if product already exists
    let existingItem = cart.find(cartItem => cartItem.name === item.name);
    if(existingItem){
        existingItem.quantity++;
    }else{
        cart.push(item);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Product Added To Cart Successfully!");
}
function clearForm(){
    form.reset();
    editIndex = -1;
    document.getElementById("addBtn").innerText = "Add Product";
}

displayProducts();

updateCartCount();