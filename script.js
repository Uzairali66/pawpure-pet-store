
let allProducts = []
let productGrid = document.getElementById("productGrid")


async function loadPetProducts(){
  let response = await fetch("./products.json")
  let products = await response.json()
  allProducts = products
  renderCards(allProducts)
}

function renderCards(products){
  productGrid.innerHTML = products.map((item) => {
    return `
         <div class="card">
        <span class="badge">${item.badge}</span>
        <img src="${item.image}" alt="${item.title}">
        <h3>${item.title}</h3>
        <p class="rating">${item.rating}</p>
        <p>${item.description}</p>
        <p class="price">${item.price}</p>
        <a href="${item.affiliateUrl}" target="_blank" rel="noopener noreferrer" class="buy-btn">Check Price on Amazon →</a>
      </div>
    `
    
  }).join("")
}

let filterButtons = document.querySelectorAll(".filter-btn")

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"))
    btn.classList.add("active")

    let selectedCategory = btn.dataset.category

    if (selectedCategory === "all") {
      renderCards(allProducts)
    }else {
      let filteredProducts = allProducts.filter((item) => item.category === selectedCategory
    )
    renderCards(filteredProducts)
    }
  })
})

 loadPetProducts()