const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());          
app.use(express.json());  

let printers = [
  { id: 1, name: "БФП Epson EcoTank L3250 Wi-Fi", type: "Струменевий БФП", color: "Чорний", speed: 33, price: 8999, description: "Кольоровий струменевий БФП 3-в-1 із системою безперервної подачі чорнил та Wi-Fi.", image: "/picture1.jpg" },
  { id: 2, name: "БФП Canon PIXMA G3411 з Wi-Fi", type: "Струменевий БФП", color: "Чорний", speed: 18, price: 7499, description: "Компактний струменевий БФП для дому та навчання з бездротовим друком.", image: "/picture2.jpg" },
  { id: 3, name: "БФП HP Smart Tank 580 Wi-Fi", type: "Струменевий БФП", color: "Чорний", speed: 22, price: 9299, description: "Економічний кольоровий струменевий БФП високого ресурсу з підтримкою Wi-Fi та Bluetooth.", image: "/picture3.jpg" },
  { id: 4, name: "Лазерний принтер Brother HL-L2300DR", type: "Лазерний", color: "Чорний", speed: 26, price: 7899, description: "Швидкісний монохромний лазерний принтер для офісу з автоматичним двостороннім друком.", image: "/picture4.jpg" },
  { id: 5, name: "БФП Pantum M6500W з Wi-Fi", type: "БФП", color: "Чорний", speed: 22, price: 6918, description: "Компактний лазерний пристрій 3-в-1 для дому та навчання.", image: "/picture5.jpg" },
  { id: 6, name: "Принтер Epson LQ-690II (C11CJ82401)", type: "Матричний", color: "Сірий", speed: 6, price: 25705, description: "Промисловий матричний принтер для безперервного друку.", image: "/picture6.jpg" },
  { id: 7, name: "Принтер HP Color Laser 150nw (4ZB95A)", type: "Лазерний", color: "Білий", speed: 18, price: 15999, description: "Кольоровий лазерний принтер з бездротовим підключенням.", image: "/picture7.jpg" },
  { id: 8, name: "Лазерний принтер HP M111w з Wi-Fi (7MD68A)", type: "Лазерний", color: "Білий", speed: 21, price: 7999, description: "Найкомпактніший лазерний принтер у своєму класі.", image: "/picture8.jpg" },
].map(p => ({ ...p, updatedAt: new Date().toISOString() }));


let nextId = 9;

function isValid(b) {
  return typeof b.name === "string" && b.name.trim().length >= 2 && b.name.length <= 60
      && Number.isInteger(b.speed) && b.speed >= 1 && b.speed <= 100
      && Number.isInteger(b.price) && b.price >= 1 && b.price <= 1000000;
}


app.get("/printers", (req, res) => {
  let result = [...printers];

  if (req.query.type && req.query.type !== "all") {
    result = result.filter(p => p.type === req.query.type);
  }

  if (req.query.maxPrice) {
    result = result.filter(p => p.price <= Number(req.query.maxPrice));
  }

 
  setTimeout(() => {
    res.json(result);
  }, 500);
});


app.get("/printers/:id", (req, res) => {
  const printer = printers.find(p => p.id === Number(req.params.id));
  if (!printer) return res.status(404).json({ error: "Принтер не знайдено" });

  setTimeout(() => {
    res.json(printer);
  }, 500);
});


app.post("/printers", (req, res) => {
  if (!isValid(req.body)) return res.status(400).json({ error: "Некоректні дані" });

  const printer = {
    id: nextId++,
    name: req.body.name.trim(),
    type: req.body.type || "Лазерний",
    speed: req.body.speed,
    price: req.body.price,
    description: req.body.description || "Опис відсутній",
    image: req.body.image || "/images/img1.jpg",
    updatedAt: new Date().toISOString(),
  };
  printers.push(printer);
  res.status(201).json(printer);
});


app.put("/printers/:id", (req, res) => {
  const printer = printers.find(p => p.id === Number(req.params.id));
  if (!printer) return res.status(404).json({ error: "Принтер не знайдено" });
  if (!isValid(req.body)) return res.status(400).json({ error: "Некоректні дані" });

  printer.name = req.body.name.trim();
  if (req.body.type) printer.type = req.body.type;
  printer.speed = req.body.speed;
  printer.price = req.body.price;
  if (req.body.description) printer.description = req.body.description;
  printer.updatedAt = new Date().toISOString();
  res.json(printer);
});


app.delete("/printers/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!printers.some(p => p.id === id)) return res.status(404).json({ error: "Принтер не знайдено" });

  printers = printers.filter(p => p.id !== id);
  res.json({ message: "Видалено" });
});

app.listen(3000, () => console.log("Сервер працює: http://localhost:3000"));