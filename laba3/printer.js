class Printer {
  constructor(id, name, description, type, speed, price, image) {
    this.id = id;                    // номер принтера
    this.name = name;                // назва
    this.description = description;  // короткий опис
    this.type = type;                // тип (лазерний, струменевий...)
    this.speed = speed;              // швидкість друку (стор/хв)
    this.price = price;              // ціна в грн
    this.image = image;              // шлях до картинки
    this.updatedAt = new Date();     // коли оновлювали, для "Last updated"
  }

  // рахую скільки хвилин пройшло
  getUpdatedText() {
    const mins = Math.floor((Date.now() - this.updatedAt) / 60000);
    return `Last updated ${mins} mins ago`;
  }

  // робить html для однієї картки
  toHTML() {
    return `
      <div class="card" data-id="${this.id}">
        <div class="img">${this.image ? `<img src="${this.image}" alt="${this.name}">` : "235x180"}</div>
        <div class="body">
          <h3>${this.name}</h3>
          <p>${this.description}</p>
          <p>Тип: ${this.type}</p>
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