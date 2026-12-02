const container = document.getElementById('item');
const message = document.getElementById('message');
const id = Number(new URLSearchParams(location.search).get('id'));

function showMessage(text, isError) {
  message.textContent = text;
  message.className = isError ? 'error' : '';
}

async function shareItem(item) {
  const data = { title: item.item_name, text: item.item_name + ' on FashioneCatalogue', url: location.href };
  try {
    if (navigator.share) {
      await navigator.share(data);
      showMessage('Shared.', false);
    } else {
      await navigator.clipboard.writeText(location.href);
      showMessage('Link copied.', false);
    }
  } catch (error) {
    if (error.name !== 'AbortError') {
      showMessage('Sharing is not available on this device.', true);
    }
  }
}

function addRow(list, term, value) {
  const dt = document.createElement('dt');
  dt.textContent = term;
  const dd = document.createElement('dd');
  dd.textContent = value;
  list.append(dt, dd);
}

function render(item) {
  document.title = item.item_name + ' | FashioneCatalogue';

  const left = document.createElement('div');
  if (item.image_file) {
    const picture = document.createElement('img');
    picture.src = 'images/' + encodeURIComponent(item.image_file);
    picture.alt = item.alt_text;
    picture.addEventListener('error', () => { picture.hidden = true; });
    left.appendChild(picture);
  }

  const right = document.createElement('div');

  const name = document.createElement('h2');
  name.textContent = item.item_name;

  const price = document.createElement('p');
  price.className = 'price';
  price.textContent = '$' + Number(item.price).toFixed(2);

  const list = document.createElement('dl');
  addRow(list, 'Brand', item.brand_name);
  addRow(list, 'Category', item.category_name);
  addRow(list, 'Colour', item.colour);
  addRow(list, 'Gender', item.gender);

  const tagList = document.createElement('ul');
  tagList.className = 'tags';
  for (const tag of (item.tags || '').split(', ').filter(Boolean)) {
    const li = document.createElement('li');
    li.textContent = tag;
    tagList.appendChild(li);
  }

  const noteLabel = document.createElement('label');
  noteLabel.htmlFor = 'note';
  noteLabel.textContent = 'Your private note (saved on this device)';
  const note = document.createElement('textarea');
  note.id = 'note';
  note.maxLength = 500;
  note.value = getNote(id);
  note.addEventListener('input', () => {
    setNote(id, note.value);
    showMessage('Note saved on this device.', false);
  });

  const buttons = document.createElement('div');
  buttons.className = 'buttons';

  const save = document.createElement('button');
  save.type = 'button';
  function paint() {
    const saved = isSaved(id);
    save.textContent = saved ? 'Saved to wishlist' : 'Save to wishlist';
    save.setAttribute('aria-pressed', String(saved));
  }
  paint();
  save.addEventListener('click', () => { toggleSaved(id); paint(); });

  const share = document.createElement('button');
  share.type = 'button';
  share.textContent = 'Share';
  share.addEventListener('click', () => shareItem(item));

  buttons.append(save, share);
  right.append(name, price, list, tagList, noteLabel, note, buttons);
  container.append(left, right);
}

async function loadItem() {
  if (!Number.isInteger(id) || id < 1) {
    showMessage('That item does not exist.', true);
    return;
  }
  try {
    const response = await fetch('/api/items/' + id);
    const item = await response.json();
    if (!response.ok) {
      showMessage(item.error || 'Something went wrong', true);
      return;
    }
    render(item);
  } catch (error) {
    showMessage('Could not load this item. Check your connection and try again.', true);
  }
}

loadItem();
