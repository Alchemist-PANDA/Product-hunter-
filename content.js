function scrapeProductData() {
  const price = document.querySelector('.pdp-price_type_normal')?.innerText;
  const title = document.querySelector('.pdp-mod-product-badge-title')?.innerText;
  const rating = document.querySelector('.score-average')?.innerText;

  console.log("Product Found:", { title, price, rating });
  
  // Save to local storage so the popup can see it
  chrome.storage.local.set({ lastScrapedProduct: { title, price, rating } });
}

// Run when the page is fully loaded
window.addEventListener('load', scrapeProductData);
