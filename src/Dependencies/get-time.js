function showTime(el){
  const box = el.nextElementSibling;
  box.textContent = new Date().toLocaleTimeString();
}

function showDate(el){
  const box = el.nextElementSibling;
  box.textContent = new Date().toLocaleDateString();
}

function showUUID(el){
  const box = el.nextElementSibling;
  box.textContent = crypto.randomUUID();
}

function showAll(el){
  const box = el.nextElementSibling;
  box.textContent =
    "Time: " + new Date().toLocaleTimeString() + " | " +
    "Date: " + new Date().toLocaleDateString() + " | " +
    "UUID: " + crypto.randomUUID();
}