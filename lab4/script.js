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

const viewPage   = document.querySelector("#view-page");
const createPage = document.querySelector("#create-page");
const editPage   = document.querySelector("#edit-page");
const searchBox  = document.querySelector("#search-box");
const tabs       = document.querySelectorAll(".tab");
const createForm = document.querySelector("#create-form");
const editForm   = document.querySelector("#edit-form");

// модалка
const modal      = document.querySelector("#modal");
const modalBox   = document.querySelector("#modal-box");
const modalTitle = document.querySelector("#modal-title");
const modalList  = document.querySelector("#modal-list");
const modalClose = document.querySelector("#modal-close");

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

// ---------- перемикання сторінок ----------
function showPage(page) {
  viewPage.hidden   = page !== "view";
  createPage.hidden = page !== "create";
  editPage.hidden   = page !== "edit";
  searchBox.hidden  = page !== "view"; // пошук потрібен тільки на списку
  tabs.forEach(t => t.classList.toggle("active", t.dataset.page === page));
}

tabs.forEach(tab => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    showPage(tab.dataset.page);
  });
});

// ---------- модальне вікно ----------
function showModal(title, messages, isError) {
  modalTitle.textContent = title;
  modalList.innerHTML = "";
  messages.forEach(text => {
    const li = document.createElement("li");
    li.textContent = text;
    modalList.append(li);
  });
  modalBox.classList.toggle("error", isError);
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
}

modalClose.addEventListener("click", closeModal);
// закриваю якщо клікнули на темний фон
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
// або на Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// ---------- валідація ----------
// правила я задала в html (required, min, max...), тут тільки перевіряю їх через checkValidity()
function getErrorText(input) {
  const v = input.validity;
  if (v.valueMissing)   return "поле обов'язкове";
  if (v.tooShort)       return `мінімум ${input.minLength} символи`;
  if (v.tooLong)        return `максимум ${input.maxLength} символів`;
  if (v.badInput)       return "введіть число";
  if (v.rangeUnderflow) return `значення не менше ${input.min}`;
  if (v.rangeOverflow)  return `значення не більше ${input.max}`;
  if (v.stepMismatch)   return "введіть ціле число";
  return "некоректне значення";
}

// повертає масив помилок, якщо він пустий - все добре
function validateForm(formEl) {
  const errors = [];
  formEl.querySelectorAll("input").forEach(input => {
    if (input.type === "text") {
      input.value = input.value.trim(); // прибираю зайві пробіли
    }
    if (!input.checkValidity()) {
      errors.push(`${input.dataset.label}: ${getErrorText(input)}`);
    }
  });
  return errors;
}

// ---------- створення принтера ----------
createForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const errors = validateForm(createForm);
  if (errors.length > 0) {
    showModal("Oh snap!", errors, true);
    return;
  }

  // новий id = найбільший id + 1
  const newId = printers.reduce((max, p) => Math.max(max, p.id), 0) + 1;
  printers.push(new Printer(
    newId,
    createForm.querySelector("#c-name").value,
    createForm.querySelector("#c-description").value,
    createForm.querySelector("#c-type").value,
    Number(createForm.querySelector("#c-speed").value),
    Number(createForm.querySelector("#c-price").value),
    "" // картинки в нового немає
  ));

  createForm.reset();
  showPage("view");
  render();
  showModal("Готово!", ["Принтер успішно додано."], false);
});

// ---------- сторінка редагування ----------
// відкриваю сторінку і підставляю дані принтера в поля
function openEditPage(id) {
  const printer = printers.find(p => p.id === id);
  if (!printer) return;

  editForm.querySelector("#e-name").value  = printer.name;
  editForm.querySelector("#e-description").value = printer.description;
  editForm.querySelector("#e-type").value  = printer.type;
  editForm.querySelector("#e-speed").value = printer.speed;
  editForm.querySelector("#e-price").value = printer.price;
  showPage("edit");
}

// тут тільки перевіряю форму, оновлення даних в цій лабі не треба
editForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const errors = validateForm(editForm);
  if (errors.length > 0) {
    showModal("Oh snap!", errors, true);
    return;
  }
  showModal("Готово!", ["Всі поля заповнені правильно."], false);
});

// кнопка Edit на картці (одна подія на весь список)
catalogEl.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-edit")) {
    openEditPage(Number(e.target.dataset.id));
  }
});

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
