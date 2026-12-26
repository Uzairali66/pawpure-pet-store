let allProducts = [];
let productGrid = document.getElementById("productGrid");

function renderCards(products) {
  productGrid.innerHTML = products
    .map((item) => {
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
      `;
    })
    .join("");
}

let filterButtons = document.querySelectorAll(".filter-btn");
const validCategories = ["all", "grooming", "food", "smart", "beds"];

function applyCategoryFilter(category, shouldScroll = false) {
  const safeCategory = validCategories.includes(category) ? category : "all";

  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === safeCategory);
  });

  if (safeCategory === "all") {
    renderCards(allProducts);
  } else {
    const filteredProducts = allProducts.filter(
      (item) => item.category === safeCategory,
    );
    renderCards(filteredProducts);
  }

  if (shouldScroll && safeCategory !== "all") {
    const topPicks = document.getElementById("top-picks");
    if (topPicks) {
      topPicks.scrollIntoView({ behavior: "smooth" });
    }
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedCategory = btn.dataset.category;
    applyCategoryFilter(selectedCategory);
    const nextHash =
      selectedCategory === "all" ? "#top-picks" : `#${selectedCategory}`;
    history.replaceState(null, "", nextHash);
  });
});

window.addEventListener("hashchange", () => {
  const hashCategory = window.location.hash.replace("#", "").toLowerCase();
  applyCategoryFilter(hashCategory, true);
});

async function loadPetProducts() {
  try {
    let response = await fetch("./products.json");
    if (!response.ok) {
      throw new Error("Failed to load");
    }
    let products = await response.json();
    allProducts = products;
    const hashCategory = window.location.hash.replace("#", "").toLowerCase();
    applyCategoryFilter(hashCategory, true);
  } catch (error) {
    productGrid.innerHTML = "<p>Unable to load products right now.</p>";
  }
}

loadPetProducts();




 const WORKER_URL =
  "https://" + "pawpure-ai-proxy" + ".uzairkhan661999" + ".workers" + ".dev";

const AI_TRACKING_ID = "pawpureai-20";

const ASIN_BY_TITLE = {
  "Swihauk Self Cleaning Slicker Brush (Blue)": "B0CLLPVZRV",
  "ChomChom Roller Pet Hair Remover (White)": "B00BAGTNAQ",
  "Maxpower Planet Dual-Sided Dog Grooming Rake (Blue)": "B07P2N8HQH",
  "Blue Buffalo Life Protection Formula Chicken Adult Dry Dog Food, 30 lb":
    "B0009YWKUA",
  "Temptations Classic Crunchy and Soft Cat Treats, Seafood Medley, 30 oz":
    "B01LNB6SKU",
  "PETKIT Upgraded Multi-Cat Recognition Automatic Cat Feeder with Camera (3L)":
    "B0CFFKWYH6",
  'LE SURE RealOrtho XL 3-Layer Orthopedic Dog Bed, 42" Grey': "B0HK88T1JN",
};

function buildAiAffiliateUrl(item) {
  const asin = ASIN_BY_TITLE[item.title];
  if (!asin) {
    return item.affiliateUrl;
  }
     return (
    "https://" +
    "www.amazon.com" +
    "/dp/" +
    asin +
    "?tag=" +
    encodeURIComponent(AI_TRACKING_ID)
  );


}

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
        link.href = buildAiAffiliateUrl(item);
        link.target = "_blank";
        link.rel = "nofollow sponsored noopener noreferrer";
        link.className = "buy-btn";
        link.textContent = `${item.title} →`;
        picks.appendChild(link);
      });

      box.appendChild(picks);
    }

    aiResult.appendChild(box);
    aiInput.value = "";
  } catch {
    aiResult.textContent = "Sorry, the AI helper could not respond right now.";
  } finally {
    aiSubmitBtn.disabled = false;
    aiSubmitBtn.textContent = "Ask AI";
  }
});
