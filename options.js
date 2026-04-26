// options.js
document.addEventListener('DOMContentLoaded', () => {
  const apiKeyInput = document.getElementById('apiKey');
  const saveBtn = document.getElementById('save');
  const statusDiv = document.getElementById('status');

  // Load saved key
  chrome.storage.local.get('openrouter_api_key', (result) => {
    if (result.openrouter_api_key) {
      apiKeyInput.value = result.openrouter_api_key;
    }
  });

  saveBtn.onclick = () => {
    const key = apiKeyInput.value.trim();
    if (!key.startsWith('sk-or-v1-')) {
      statusDiv.textContent = 'Please enter a valid OpenRouter key.';
      return;
    }
    chrome.storage.local.set({ openrouter_api_key: key }, () => {
      statusDiv.textContent = 'API key saved!';
      setTimeout(() => statusDiv.textContent = '', 2000);
    });
  };
});
