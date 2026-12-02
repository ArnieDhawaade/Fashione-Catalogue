function makeCard(item, onChange) {
  const card = document.createElement('article');
  card.className = 'card';
  const link = 'item.html?id=' + item.item_id;

  if (item.image_file) {
    const anchor = document.createElement('a');
    anchor.href = link;
    const picture = document.createElement('img');
    picture.src = 'images/' + encodeURIComponent(item.image_file);
    picture.alt = item.alt_text;
    picture.loading = 'lazy';
    picture.addEventListener('error', () => { picture.hidden = true; });
    anchor.appendChild(picture);
    card.appendChild(anchor);
  }

  const body = document.createElement('div');
  body.className = 'card-body';

  const name = document.createElement('h2');
  const nameLink = document.createElement('a');
  nameLink.href = link;
  nameLink.textContent = item.item_name;
  name.appendChild(nameLink);

  const details = document.createElement('p');
  details.textContent = item.brand_name + ' / ' + item.category_name;

  const extra = document.createElement('p');
  extra.textContent = item.colour + ' / ' + item.gender;

  const price = document.createElement('p');
  price.className = 'price';
  price.textContent = '$' + Number(item.price).toFixed(2);

  const save = document.createElement('button');
  save.type = 'button';
  save.setAttribute('aria-label', 'Save ' + item.item_name + ' to wishlist');

  function paint() {
    const saved = isSaved(item.item_id);
    save.textContent = saved ? 'Saved' : 'Save';
    save.setAttribute('aria-pressed', String(saved));
  }

  paint();
  save.addEventListener('click', () => {
    toggleSaved(item.item_id);
    paint();
    if (onChange) onChange();
  });

  body.append(name, details, extra, price, save);
  card.appendChild(body);
  return card;
}
