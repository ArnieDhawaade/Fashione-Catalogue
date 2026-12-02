const form = document.getElementById('filters');
const results = document.getElementById('results');
const statusMessage = document.getElementById('status');

const FIELDS = ['q', 'category', 'brand', 'colour', 'gender', 'tag', 'maxPrice', 'sort'];

async function loadItems() {
  statusMessage.textContent = 'Loading...';
  statusMessage.className = '';

  const params = new URLSearchParams();
  for (const id of FIELDS) {
    const value = document.getElementById(id).value.trim();
    if (value) params.set(id, value);
  }
  const savedOnly = document.getElementById('savedOnly').checked;

  try {
    const response = await fetch('/api/items?' + params.toString());
    const data = await response.json();

    if (!response.ok) {
      results.replaceChildren();
      statusMessage.textContent = data.error || 'Something went wrong';
      statusMessage.className = 'error';
      return;
    }

    const shown = savedOnly ? data.filter((item) => isSaved(item.item_id)) : data;
    results.replaceChildren();
    for (const item of shown) {
      results.appendChild(makeCard(item, savedOnly ? loadItems : null));
    }
    statusMessage.textContent = shown.length + ' item(s) found';
  } catch (error) {
    statusMessage.textContent = 'Could not load items. Check your connection and try again.';
    statusMessage.className = 'error';
  }
}

async function fillSelect(id, url, field) {
  try {
    const response = await fetch(url);
    const rows = await response.json();
    const select = document.getElementById(id);
    for (const row of rows) {
      const option = document.createElement('option');
      option.value = row[field];
      option.textContent = row[field];
      select.appendChild(option);
    }
  } catch (error) {
    return;
  }
}

function makeCell(tag, text) {
  const cell = document.createElement(tag);
  cell.textContent = text;
  return cell;
}

async function showStats() {
  const statsBox = document.getElementById('stats');
  try {
    const response = await fetch('/api/stats');
    const rows = await response.json();

    const table = document.createElement('table');
    const headerRow = document.createElement('tr');
    headerRow.append(makeCell('th', 'Brand'), makeCell('th', 'Items'), makeCell('th', 'Average price'));
    table.appendChild(headerRow);

    for (const row of rows) {
      const tableRow = document.createElement('tr');
      tableRow.append(
        makeCell('td', row.brand_name),
        makeCell('td', row.total_items),
        makeCell('td', '$' + row.average_price.toFixed(2))
      );
      table.appendChild(tableRow);
    }
    statsBox.replaceChildren(table);
  } catch (error) {
    statsBox.textContent = 'Statistics are not available offline.';
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  loadItems();
});

form.addEventListener('reset', () => {
  setTimeout(loadItems, 0);
});

document.getElementById('statsButton').addEventListener('click', showStats);

fillSelect('category', '/api/categories', 'category_name');
fillSelect('brand', '/api/brands', 'brand_name');
fillSelect('colour', '/api/colours', 'colour');
fillSelect('tag', '/api/tags', 'tag_name');
loadItems();
