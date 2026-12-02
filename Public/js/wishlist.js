const results = document.getElementById('results');
const statusMessage = document.getElementById('status');

async function loadWishlist() {
  try {
    const response = await fetch('/api/items?sort=name');
    const data = await response.json();

    if (!response.ok) {
      statusMessage.textContent = data.error || 'Something went wrong';
      statusMessage.className = 'error';
      return;
    }

    const saved = data.filter((item) => isSaved(item.item_id));
    results.replaceChildren();
    for (const item of saved) {
      results.appendChild(makeCard(item, loadWishlist));
    }
    statusMessage.className = '';
    statusMessage.textContent = saved.length === 0
      ? 'Nothing saved yet. Press Save on any item in the catalogue.'
      : saved.length + ' saved item(s)';
  } catch (error) {
    statusMessage.textContent = 'Could not load your wishlist. Check your connection.';
    statusMessage.className = 'error';
  }
}

loadWishlist();
