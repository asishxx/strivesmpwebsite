const API_URL = "https://strivesmpwebsite-production.up.railway.app/api/store";

const token = localStorage.getItem("token");

let products = [];

let filteredProducts = [];

//
// ==========================================
// LOAD PRODUCTS
// ==========================================
//

async function loadProducts() {

    try {

        const response = await fetch(API_URL, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        if (!response.ok) {

            throw new Error("Unable to load products.");

        }

        products = await response.json();

        filteredProducts = [...products];

        renderProducts();

        updateStats();

    }

    catch (err) {

        console.error(err);

        alert("Unable to load products.");

    }

}

//
// ==========================================
// RENDER TABLE
// ==========================================
//

function renderProducts() {

    const tbody = document.querySelector("#productsTable tbody");

    tbody.innerHTML = "";

    filteredProducts.forEach(product => {

        tbody.innerHTML += `

        <tr>

            <td>${product.id}</td>

            <td>

                <img
                    src="${product.image || "../assets/images/defaultstore.jpg"}"
                    style="
                        width:70px;
                        height:70px;
                        object-fit:cover;
                        border-radius:10px;
                    ">

            </td>

            <td>

                ${product.name}

            </td>

            <td>

                ${product.category}

            </td>

            <td>

                ₹${Number(product.price).toFixed(2)}

            </td>

            <td>

                ${product.stock}

            </td>

            <td>

                ${product.featured ? "⭐ Yes" : "—"}

            </td>

            <td>

                ${product.visible ? "👁 Visible" : "🚫 Hidden"}

            </td>

            <td>

                <button onclick="editProduct(${product.id})">

                    Edit

                </button>

                <button
                    style="background:#ff4d4d;margin-left:8px;"
                    onclick="deleteProduct(${product.id})">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

}

//
// ==========================================
// DASHBOARD STATS
// ==========================================
//

function updateStats() {

    document.getElementById("totalProducts").innerText =
        products.length;

    document.getElementById("featuredProducts").innerText =
        products.filter(p => p.featured).length;

    document.getElementById("visibleProducts").innerText =
        products.filter(p => p.visible).length;

    document.getElementById("categories").innerText =
        new Set(products.map(p => p.category)).size;

}
//
// ==========================================
// SEARCH PRODUCTS
// ==========================================
//

document.getElementById("search").addEventListener("input", function () {

    const value = this.value.toLowerCase();

    filteredProducts = products.filter(product =>

        product.name.toLowerCase().includes(value) ||

        product.category.toLowerCase().includes(value)

    );

    renderProducts();

});

//
// ==========================================
// OPEN ADD MODAL
// ==========================================
//

function openAddModal() {

    document.getElementById("modalTitle").innerText =
        "Add Product";

    document.getElementById("productId").value = "";

    document.getElementById("name").value = "";

    document.getElementById("description").value = "";

    document.getElementById("image").value = "";

    document.getElementById("price").value = "";

    document.getElementById("old_price").value = "";

    document.getElementById("category").value = "Rank";

    document.getElementById("buy_link").value = "";

    document.getElementById("stock").value = 0;

    document.getElementById("display_order").value = 0;

    document.getElementById("featured").checked = false;

    document.getElementById("visible").checked = true;

    document.getElementById("imagePreview").style.display = "none";

    document.getElementById("imagePreview").src = "";

    document.getElementById("productModal").style.display = "flex";

}

//
// ==========================================
// CLOSE MODAL
// ==========================================
//

function closeModal() {

    document.getElementById("productModal").style.display = "none";

}

//
// ==========================================
// EDIT PRODUCT
// ==========================================
//

function editProduct(id) {

    const product = products.find(p => p.id === id);

    if (!product) return;

    document.getElementById("modalTitle").innerText =
        "Edit Product";

    document.getElementById("productId").value =
        product.id;

    document.getElementById("name").value =
        product.name;

    document.getElementById("description").value =
        product.description || "";

    document.getElementById("image").value =
        product.image || "";

    document.getElementById("price").value =
        product.price;

    document.getElementById("old_price").value =
        product.old_price || "";

    document.getElementById("category").value =
        product.category;

    document.getElementById("buy_link").value =
        product.buy_link || "";

    document.getElementById("stock").value =
        product.stock;

    document.getElementById("display_order").value =
        product.display_order;

    document.getElementById("featured").checked =
        product.featured;

    document.getElementById("visible").checked =
        product.visible;

    if (product.image) {

        document.getElementById("imagePreview").src =
            product.image;

        document.getElementById("imagePreview").style.display =
            "block";

    }

    else {

        document.getElementById("imagePreview").style.display =
            "none";

    }

    document.getElementById("productModal").style.display =
        "flex";

}
//
// ==========================================
// SAVE PRODUCT
// ==========================================
//

async function saveProduct() {

    const id = document.getElementById("productId").value;

    const product = {

        name: document.getElementById("name").value,

        description: document.getElementById("description").value,

        image: document.getElementById("image").value,

        price: parseFloat(document.getElementById("price").value),

        old_price: document.getElementById("old_price").value
            ? parseFloat(document.getElementById("old_price").value)
            : null,

        category: document.getElementById("category").value,

        buy_link: document.getElementById("buy_link").value,

        stock: parseInt(document.getElementById("stock").value) || 0,

        featured: document.getElementById("featured").checked,

        visible: document.getElementById("visible").checked,

        display_order:
            parseInt(document.getElementById("display_order").value) || 0

    };

    if (!product.name || !product.price) {

        alert("Please fill all required fields.");

        return;

    }

    try {

        const url = id

            ? `${API_URL}/${id}`

            : API_URL;

        const method = id

            ? "PUT"

            : "POST";

        const response = await fetch(url, {

            method,

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify(product)

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(data.message);

        }

        closeModal();

        loadProducts();

        alert(

            id

                ? "Product updated successfully."

                : "Product added successfully."

        );

    }

    catch (err) {

        console.error(err);

        alert(err.message);

    }

}
//
// ==========================================
// DELETE PRODUCT
// ==========================================
//

async function deleteProduct(id) {

    if (!confirm("Are you sure you want to delete this product?")) {

        return;

    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "DELETE",

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(data.message);

        }

        loadProducts();

    }

    catch (err) {

        console.error(err);

        alert(err.message);

    }

}

//
// ==========================================
// IMAGE PREVIEW
// ==========================================
//

document.getElementById("image").addEventListener("input", function () {

    const preview = document.getElementById("imagePreview");

    if (this.value.trim() !== "") {

        preview.src = this.value;

        preview.style.display = "block";

    }

    else {

        preview.src = "";

        preview.style.display = "none";

    }

});

//
// ==========================================
// CLOSE MODAL WHEN CLICKING OUTSIDE
// ==========================================
//

window.onclick = function (event) {

    const modal = document.getElementById("productModal");

    if (event.target === modal) {

        closeModal();

    }

};

//
// ==========================================
// ESC KEY CLOSES MODAL
// ==========================================
//

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeModal();

    }

});

//
// ==========================================
// INITIAL LOAD
// ==========================================
//

loadProducts();