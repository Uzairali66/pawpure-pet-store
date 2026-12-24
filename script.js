
let allProducts = []
let productGrid = document.getElementById("productGrid")


async function loadPetProducts(){
  try {
  let response = await fetch("./products.json")
  if(!response.ok){
    throw new Error("Failed to load")
  }
  let products = await response.json()
  allProducts = products
  renderCards(allProducts)
} catch(error){
  productGrid.innerHTML = "<p>Unable to load products right now.</p>"
}

}

function renderCards(products){
  productGrid.innerHTML = products.map((item) => {
    return `
         <div class="card">
        <span class="badge">${item.badge}</span>
        <a href="${item.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener noreferrer">
        
        <img src="${item.image}" alt="${item.title}">
        <h3>${item.title}</h3>

        </a>
        <p class="rating">${item.rating}</p>
        <p>${item.description}</p>
        <p class="price">${item.price}</p>
       <a href="${item.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener noreferrer" class="buy-btn">Check Price on Amazon →</a>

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


 const WORKER_URL =
  "https://" + "pawpure-ai-proxy" + ".uzairkhan661999" + ".workers" + ".dev";

const aiForm = document.getElementById("aiForm");
const aiInput = document.getElementById("aiInput");
const aiSubmitBtn = document.getElementById("aiSubmitBtn");
const aiResult = document.getElementById("aiResult");

aiForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const question = aiInput.value.trim();
  if (!question) return;

  aiSubmitBtn.disabled = true;
  aiSubmitBtn.textContent = "Thinking...";
  aiResult.textContent = "";

  try {
    const res = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Request failed");
    }

    const box = document.createElement("div");
    box.className = "ai-reply-box";

    const replyText = document.createElement("p");
    replyText.textContent = data.reply;
    box.appendChild(replyText);

    if (Array.isArray(data.products) && data.products.length > 0) {
      const picks = document.createElement("div");
      picks.className = "ai-picks";

      data.products.forEach((item) => {
        const link = document.createElement("a");
        link.href = item.affiliateUrl;
        link.target = "_blank";
        link.rel = "nofollow sponsored noopener noreferrer";
        link.className = "buy-btn";
        link.textContent = `${item.title} →`;
        picks.appendChild(link);
      });

      box.appendChild(picks);
    }

    aiResult.appendChild(box);
  } catch {
    aiResult.textContent = "Sorry, the AI helper could not respond right now.";
  } finally {
    aiSubmitBtn.disabled = false;
    aiSubmitBtn.textContent = "Ask AI";
  }
});
