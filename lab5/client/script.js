const API_URL = "http://localhost:3000/printers";

let printers = [];
let searchQuery = "";
let editingId = null;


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

const modal      = document.querySelector("#modal");
const modalBox   = document.querySelector("#modal-box");
const modalTitle = document.querySelector("#modal-title");
const modalList  = document.querySelector("#modal-list");
const modalClose = document.querySelector("#modal-close");





async function loadPrinters() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Не вдалося завантажити принтери");
    
    const data = await res.json();
    printers = data.map(Printer.fromJSON);
    render();
  } catch (err) {
    showModal("Помилка", [err.message], true);
  }
}


async function createPrinter(data) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Помилка при створенні принтера");
  return await res.json();
}

async function updatePrinter(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Помилка при оновленні принтера");
  return await res.json();
}


async function deletePrinter(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Помилка при видаленні принтера");
}









function getVisiblePrinters() {
  const q = searchQuery.trim().toLowerCase();
  let list = printers.filter(p => p.name.toLowerCase().includes(q));
  
  if (sortToggle.checked) {
    list.sort((a, b) => b.price - a.price);
  }
  return list;
}

function render() {
  const list = getVisiblePrinters();
  catalogEl.innerHTML = list.length === 0 
    ? `<p class="empty">Нічого не знайдено</p>` 
    : list.map(p => p.toHTML()).join("");
}

function showPage(page) {
  viewPage.hidden   = page !== "view";
  createPage.hidden = page !== "create";
  editPage.hidden   = page !== "edit";
  searchBox.hidden  = page !== "view";
  tabs.forEach(t => t.classList.toggle("active", t.dataset.page === page));
}

tabs.forEach(tab => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    showPage(tab.dataset.page);
  });
});








function showModal(title, messages, isError) {
  modalTitle.textContent = title;
  modalList.innerHTML = messages.map(msg => `<li>${msg}</li>`).join("");
  modalBox.classList.toggle("error", isError);
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });


function validateForm(formEl) {
  const errors = [];
  formEl.querySelectorAll("input").forEach(input => {
    if (input.type === "text") input.value = input.value.trim();
    if (!input.checkValidity()) {
      errors.push(`${input.dataset.label || 'Поле'}: ${input.validationMessage}`);
    }
  });
  return errors;
}

function readForm(formEl, prefix) {
  return {
    name:  formEl.querySelector(`#${prefix}-name`).value,
    speed: Number(formEl.querySelector(`#${prefix}-speed`).value),
    price: Number(formEl.querySelector(`#${prefix}-price`).value),
  };
}






createForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const errors = validateForm(createForm);
  if (errors.length > 0) return showModal("Oh snap!", errors, true);

  try {
    await createPrinter(readForm(createForm, "c"));
    createForm.reset();
    await loadPrinters();
    showPage("view");
    showModal("Готово!", ["Принтер успішно додано."], false);
  } catch (err) {
    showModal("Oh snap!", [err.message], true);
  }
});





function openEditPage(id) {
  const printer = printers.find(p => p.id === id);
  if (!printer) return;

  editingId = id;
  editForm.querySelector("#e-name").value  = printer.name;
  editForm.querySelector("#e-speed").value = printer.speed;
  editForm.querySelector("#e-price").value = printer.price;
  showPage("edit");
}

editForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const errors = validateForm(editForm);
  if (errors.length > 0) return showModal("Oh snap!", errors, true);

  try {
    await updatePrinter(editingId, readForm(editForm, "e"));
    await loadPrinters();
    showPage("view");
    showModal("Готово!", ["Зміни збережено."], false);
  } catch (err) {
    showModal("Oh snap!", [err.message], true);
  }
});





catalogEl.addEventListener("click", async (e) => {
  const id = Number(e.target.dataset.id);

  if (e.target.classList.contains("btn-remove")) {
    try {
      await deletePrinter(id);
      await loadPrinters();
    } catch (err) {
      showModal("Помилка", [err.message], true);
    }
  }
  if (e.target.classList.contains("btn-edit")) {
    openEditPage(id);
  }
});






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
  const list = getVisiblePrinters();
  const total = list.reduce((sum, p) => sum + p.price, 0);
  totalEl.textContent = `${total} грн`;
});





loadPrinters();
setInterval(render, 60000);
