function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

class Printer {
  constructor(id, name, speed, price, image, updatedAt = new Date()) {
    this.id = id;
    this.name = name;
    this.speed = speed;
    this.price = price;
    this.image = image;
    this.updatedAt = new Date(updatedAt);
  }

  
  static fromJSON(obj) {
    return new Printer(obj.id, obj.name, obj.speed, obj.price, obj.image, obj.updatedAt);
  }

  getUpdatedText() {
    const mins = Math.floor((Date.now() - this.updatedAt) / 60000);
    return `Last updated ${mins} mins ago`;
  }

  toHTML() {
    const name = escapeHtml(this.name);
    return `
      <div class="card" data-id="${this.id}">
        <div class="img">${this.image ? `<img src="${escapeHtml(this.image)}" alt="${name}">` : "235x180"}</div>
        <div class="body">
          <h3>${name}</h3>
          <p>Швидкодія друку: ${this.speed} стор/хв</p>
          <p>Ціна: ${this.price} грн</p>
          <p class="updated">${this.getUpdatedText()}</p>
          <div class="actions">
            <button class="btn btn-edit" data-id="${this.id}">Edit</button>
            <button class="btn btn-remove" data-id="${this.id}">Remove</button>
          </div>
        </div>
      </div>`;
  }
}