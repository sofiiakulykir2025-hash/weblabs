// ---------- дані ----------
const IMG_EXT = "jpg"; // розширення моїх фото (jpg або png)
let printers = [
  new Printer(1, "БФП Canon i-SENSYS MF287dw з Wi-Fi", "Багатофункціональний лазерний пристрій для офісу з Wi-Fi.", "Лазерний", 28, 23299, `images/img1.${IMG_EXT}`),
  new Printer(2, "Принтер A4 HP LaserJet Pro 3003dw з Wi-Fi", "Швидкий монохромний принтер формату A4.", "Лазерний", 33, 14969, `images/img2.${IMG_EXT}`),
  new Printer(3, "БФП A3 Epson EcoTank L14150 Wi-Fi", "Струменевий пристрій формату A3 з системою СБПЧ.", "Струменевий", 38, 33069, `images/img3.${IMG_EXT}`),
  new Printer(4, "БФП Epson EcoTank M2140 (C11CG27405)", "Монохромний струменевий БФП з великим ресурсом.", "Струменевий", 39, 15009, `images/img4.${IMG_EXT}`),
  new Printer(5, "БФП Pantum M6500W з Wi-Fi", "Компактний лазерний БФП для дому та офісу.", "Лазерний", 22, 6918, `images/img5.${IMG_EXT}`),
  new Printer(6, "Принтер Epson LQ-690II (C11CJ82401)", "Матричний принтер для друку документів у кілька копій.", "Матричний", 6, 25705, `images/img6.${IMG_EXT}`),
  new Printer(7, "Принтер HP Color Laser 150nw (4ZB95A)", "Кольоровий лазерний принтер з Wi-Fi.", "Лазерний", 18, 15999, `images/img7.${IMG_EXT}`),
  new Printer(8, "Лазерний принтер HP M111w з Wi-Fi (7MD68A)", "Невеликий монохромний принтер для домашнього використання.", "Лазерний", 21, 7999, `images/img8.${IMG_EXT}`),
];

let searchQuery = ""; // що зараз шукаємо

// ---------- елементи зі сторінки ----------
const catalogEl  = document.querySelector("#catalog");
const searchEl   = document.querySelector("#search");
const searchBtn  = document.querySelector("#search-btn");
const clearBtn   = document.querySelector("#clear-btn");
const sortToggle = document.querySelector("#sort-toggle");
const countBtn   = document.querySelector("#count-btn");
const totalEl    = document.querySelector("#total");

// ---------- пошук, сортування, сума ----------
// пошук по назві (filter)
function searchPrinters(list, query) {
  const q = query.trim().toLowerCase();
  return list.filter(p => p.name.toLowerCase().includes(q));
}

// сортую від дорогих до дешевих (sort), копію масиву щоб не міняти оригінал
function sortByPrice(list) {
  return [...list].sort((a, b) => b.price - a.price);
}

// сума цін усіх принтерів (reduce)
function getTotalPrice(list) {
  return list.reduce((sum, p) => sum + p.price, 0);
}

// що показувати зараз: спочатку пошук, потім сортування якщо ввімкнено
function getVisiblePrinters() {
  let result = searchPrinters(printers, searchQuery);
  if (sortToggle.checked) {
    result = sortByPrice(result);
  }
  return result;
}

// ---------- показ карток ----------
function render() {
  const list = getVisiblePrinters();
  catalogEl.innerHTML = "";

  if (list.length === 0) {
    catalogEl.insertAdjacentHTML("beforeend", `<p class="empty">Нічого не знайдено</p>`);
    return;
  }
  // map перетворює кожен принтер в html
  catalogEl.insertAdjacentHTML("beforeend", list.map(p => p.toHTML()).join(""));
}

// ---------- кнопки на сторінці зі списком ----------
searchBtn.addEventListener("click", () => {
  searchQuery = searchEl.value;
  render();
});

clearBtn.addEventListener("click", () => {
  searchEl.value = "";
  searchQuery = "";
  sortToggle.checked = false;
  totalEl.textContent = "—";
  render();
});

sortToggle.addEventListener("change", render);

countBtn.addEventListener("click", () => {
  totalEl.textContent = getTotalPrice(getVisiblePrinters()) + " грн";
});

// перший показ
render();