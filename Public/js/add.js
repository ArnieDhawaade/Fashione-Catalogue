const addForm = document.getElementById('addForm');
const message = document.getElementById('message');
const tagBox = document.getElementById('tagBox');

async function fillDropdown(url, selectId, idName, textName) {
  try {
    const response = await fetch(url);
    const rows = await response.json();
    const select = document.getElementById(selectId);
    for (const row of rows) {
      const option = document.createElement('option');
      option.value = row[idName];
      option.textContent = row[textName];
      select.appendChild(option);
    }
  } catch (error) {
    message.textContent = 'Could not load the lists. Check your connection.';
    message.className = 'error';
  }
}

async function fillTags() {
  try {
    const response = await fetch('/api/tags');
    const rows = await response.json();
    for (const row of rows) {
      const label = document.createElement('label');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.value = row.tag_id;
      label.append(box, ' ' + row.tag_name);
      tagBox.appendChild(label);
    }
  } catch (error) {
    return;
  }
}

fillDropdown('/api/brands', 'brand_id', 'brand_id', 'brand_name');
fillDropdown('/api/categories', 'category_id', 'category_id', 'category_name');
fillTags();

addForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const tagIds = [...tagBox.querySelectorAll('input:checked')].map((box) => Number(box.value));

  const newItem = {
    item_name: document.getElementById('item_name').value.trim(),
    brand_id: Number(document.getElementById('brand_id').value),
    category_id: Number(document.getElementById('category_id').value),
    colour: document.getElementById('colour').value.trim(),
    gender: document.getElementById('gender').value,
    price: Number(document.getElementById('price').value),
    image_file: document.getElementById('image_file').value.trim(),
    alt_text: document.getElementById('alt_text').value.trim(),
    tag_ids: tagIds
  };

  try {
    const response = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem)
    });
    const data = await response.json();

    if (response.ok) {
      message.textContent = 'Item saved!';
      message.className = '';
      addForm.reset();
    } else {
      message.textContent = (data.errors || [data.error]).join('. ');
      message.className = 'error';
    }
  } catch (error) {
    message.textContent = 'You are offline. Connect to the internet to add items.';
    message.className = 'error';
  }
});
