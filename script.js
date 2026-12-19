
let productGrid = document.getElementById("productGrid")


async function loadPetProducts(){
  let response = await fetch("./products.json")
  let products = await response.json()
  renderCards(products)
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
    
  }).join()
}

 loadPetProducts()