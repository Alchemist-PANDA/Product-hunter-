// popup.js
const dataDiv = document.getElementById('data');
const analyzeBtn = document.getElementById('analyze');

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

function showProduct(product) {
  if (!product || !product.title) {
    dataDiv.textContent = 'No product found on this page.';
    analyzeBtn.disabled = true;
    return;
  }
  dataDiv.innerHTML = `<b>${product.title}</b><br>Price: ${product.price || 'N/A'}<br>Rating: ${product.rating || 'N/A'}`;
  analyzeBtn.disabled = false;
}


function analyzeProduct(product) {
  dataDiv.textContent = 'Analyzing with AI...';
  chrome.storage.local.get('openrouter_api_key', (result) => {
    const apiKey = result.openrouter_api_key;
    if (!apiKey) {
      dataDiv.textContent = 'Please set your OpenRouter API key in the extension options.';
      return;
    }
    fetch(OPENROUTER_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are a shopping assistant. Analyze the product deal and give a short verdict (e.g., "This is a 9/10 deal!" or "Wait, I found it cheaper on AliExpress!")' },
          { role: 'user', content: `Product: ${product.title}\nPrice: ${product.price}\nRating: ${product.rating}` }
        ]
      })
    })
      .then(res => res.json())
      .then(json => {
        const verdict = json.choices?.[0]?.message?.content || 'No response from AI.';
        dataDiv.textContent = verdict;
      })
      .catch(err => {
        dataDiv.textContent = 'Error contacting AI: ' + err.message;
      });
  });
}

chrome.storage.local.get('lastScrapedProduct', (result) => {
  showProduct(result.lastScrapedProduct);
  analyzeBtn.onclick = () => analyzeProduct(result.lastScrapedProduct);
});
