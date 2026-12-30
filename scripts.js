let cart = JSON.parse(localStorage.getItem("cart")) ||[]

let activeCatagory = "all"
let searchQuery = " ";


const products = [
    // electronics products
    {
        id: 1,
        name: "Wireless Headset",
        price: 199.99,
        image: "./assets/headset.jpg",
        category: "electronics",
        description: "Noise-cancelling wireless headphones", 
    },

    {
        id: 2,
        name: "Halmet",
        price: 299.99,
        image: "./assets/Halmet.jpg",
        category: "sports",
        description: "Verry comportable in the every condition and military guard ", 
    },
    {
        id: 3,
        name: "Eagle Leather",
        price: 259.99,
        image: "./assets/Eagle Leather.jpg",
        category: "fashion",
        description: "Male Leather Jacket and military guard ", 
    },
    {
        id: 4,
        name: "Air Fryer",
        price:259.99,
        image: "./assets/Air Fryer.jpg",
        category: "home",
        description: "Very Sefety and Potable Material ever", 
    },

    {
        id: 5,
        name: "Air Force Shoes",
        price: 259.99,
        image: "./assets/AirForceShoes.jpg",
        category: "fashion",
        description: "Beuatyfull and light shoes", 
    },

    {
        id: 6,
        name: "Aye Glass",
        price: 99.99,
        image: "./assets/AyeGlass.avif",
        category: "fashion",
        description: "Male Leather Jacket and military guard ", 
    },
    {
        id: 7,
        name: "Blenders",
        price: 249.99,
        image: "./assets/Blenders.jpg",
        category: "home",
        description: "fine Juice is note only from fine hause", 
    },
    {
        id: 8,
        name: "Dumbles",
        price: 99.99,
        image: "./assets/Dumbles.avif",
        category: "sports",
        description: "You can get all the types of Dambles", 
    },
    {
        id: 9,
        name: "Gaming",
        price: 399.99,
        image: "./assets/gemingTools.webp",
        category: "electronics",
        description: "All Gaming materials in one pack", 
    },

    {
        id: 10,
        name: "Gaming Mause",
        price: 59.99,
        image: "./assets/mouse.jpg",
        category: "electronics",
        description: "The Best Gaming Mause Ever", 
    },
    {
        id: 11,
        name: "Prayer Mat",
        price: 49.99,
        image: "./assets/Prayer Mat.jpg",
        category: "home",
        description: "Safety and Lexurios Prayer Met", 
    },
    {
        id: 12,
        name: "Robot Cleanig",
        price: 259.99,
        image: "./assets/Robot Cleanig.avif",
        category: "home",
        description: "This Robot can Wash and drain the hause at the same time", 
    },

];


function initProducts(){
    const container = document.getElementById("products-container");
    products.forEach((product)=>{
        const productCard = document.createElement("div");
        productCard.className = "product-card"
        productCard.innerHTML = `
        <img src = "${product.image}" alt = "${product.name}" class = "product-image ">
         <h2 class = "product-title">${product.name}</h2>
         <p class = "product-description">${product.description}</p>
         <p class = "product-price">${product.price}</p>
         <button class = "add-to-cart" onclick=addToCart(${product.id})>Add to cart</button>
        `;
    container.appendChild(productCard);
    });  
}
console.log("JavaScript is connected!");
function toggleCart() {
    const cart = document.getElementById("cart-sidebar");

    cart.classList.toggle("active");

    console.log(cart.className);
}

function saveCartToLocalStorege(){
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(productId){
    const product = products.find((p)=>p.id === productId)
    const existingItem = cart.find((item)=> item.id === productId)

if (existingItem) {
    existingItem.quantity++;
} else {
    cart.push({...product,quantity:1})
}

updateCartDisplay();
saveCartToLocalStorege();
}

function updateCartDisplay(){
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = " ";
  let total = 0;

  cart.forEach((item)=>{
    total += item.price * item.quantity
    const cartItem = document.createElement("div")
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
    <div style = "display: flex; align-items: center";>
       <img src = "${item.image}" alt = "${item.name}">
         <div>
           <h3>${item.name}</h3>
           <p>${item.price} * ${item.quantity}</p>
         </div>
    </div>
    <button class = "remove-item" onclick = "removeFromcart(${item.id})" >X</button>
    `;
    cartItems.appendChild(cartItem);
  });

  cartCount.textContent = cart.reduce((sum,item)=> sum + item.quantity,0)
  cartTotal.textContent = total.toFixed(2)

}

function removeFromcart(productId){
    cart = cart.filter((item)=> item.id !== productId);
    updateCartDisplay();
    saveCartToLocalStorege();
};
document.addEventListener("DOMContentLoaded", () =>{
    initProducts();
    initStore();
});

// payment detaile
function showPaymentModal(){
    if (cart.length === 0) {
        return alert("Your cart in empty");
    }

    document.getElementById("payment-total").textContent = cart
    .reduce((sum, item)=> sum + item.price * item.quantity, 0)
    .toFixed(2);
    document.getElementById("payment-modal").style.display = "block";
}

function closePaymentModel(){
    document.getElementById("payment-modal").style.display = "none";
    resetPaymentUI();
}
function resetPaymentUI(){
    document.getElementById("payment-form").reset();
    document.getElementById("paymnet-processing").style.display = "none";
    document.getElementById("payment-success").style.display = "none";
    document.getElementById("payment-form").style.display = "block";
}
function processPayment(e){
    e.preventDefault()
    // show processing animation
    document.getElementById("paymnet-processing").style.display = "block";
    setTimeout(()=>{
        document.getElementById("paymnet-processing").style.display = "none"
        document.getElementById("payment-success").style.display = "block";

        setTimeout(()=>{
            cart = []
            localStorage.removeItem("cart")
            updateCartDisplay()
            closePaymentModel()
        },2000)
    },3000)
}

// filter and display products

function displayProducts(){
    const container = document.getElementById("products-container");
    container.innerHTML = " ";

    const filterProducts = products.filter((product)=>{
        const matchsCatagory = activeCatagory === "all" || product.category === activeCatagory
        const matchsSearch = product.name.toLocaleLowerCase().includes(searchQuery) || 
        product.description.toLocaleLowerCase().includes(searchQuery)

        return matchsCatagory && matchsSearch;
    });

    filterProducts.forEach((product) =>{
        const productCard = document.createElement("div");
        productCard.className = "product-card";
        productCard.innerHTML = `

             <img src = "${product.image}" alt = "${product.name}" class = "product-image ">
              <h2 class = "product-title">${product.name}</h2>
              <p class = "product-description">${product.description}</p>
              <p class = "product-price">${product.price}</p>
              <button class = "add-to-cart" onclick=addToCart(${product.id})>Add to cart</button>
        `;
      container.appendChild(productCard);
        
    })

}


// Initialize

function setUpEventListners(){
 //eventner lisnear setup
 // search functionality

document.getElementById("search-input").addEventListener("input", (e)=>{
    searchQuery = e.target.value.toLowerCase();
    displayProducts();
});

//Catagory filter
document.querySelectorAll(".catagory-btn").forEach((btn)=>{
    btn.addEventListener("click", () =>{
        document.querySelectorAll(".catagory-btn").forEach((b)=>{
            b.classList.remove("active");
            btn.classList.add("active");
            activeCatagory = btn.dataset.catagory;
            displayProducts();
        });
    });
});

}

function initStore(){
    displayProducts();
    setUpEventListners();
    updateCartDisplay();
}

