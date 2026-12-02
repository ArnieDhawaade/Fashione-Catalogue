function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    return;
  }
}

function getSaved() {
  const list = readJson('sv-saved', []);
  return Array.isArray(list) ? list : [];
}

function isSaved(id) {
  return getSaved().includes(id);
}

function toggleSaved(id) {
  const list = getSaved();
  const position = list.indexOf(id);
  if (position === -1) {
    list.push(id);
  } else {
    list.splice(position, 1);
  }
  writeJson('sv-saved', list);
}

function getNote(id) {
  const notes = readJson('sv-notes', {});
  return typeof notes[id] === 'string' ? notes[id] : '';
}

function setNote(id, text) {
  const notes = readJson('sv-notes', {});
  notes[id] = text.slice(0, 500);
  writeJson('sv-notes', notes);
}
