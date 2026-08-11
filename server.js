const express = require("express");
const morgan = require("morgan");
const useProduct = require("./index.routes.js");

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.use(useProduct);


let products = [{ id: 1, name: "Camiseta", description: "Large", price: 10.0 }];

app.use((req, res, next) => {
  console.log(`Route: ${req.url}, Method: ${req.method}`);
  next();
});

app.get("/product/:id", (req, res) => {
  const result = products.find((element) => {
    return element.id === parseInt(req.params.id);
  });
  if (!result) {
    return res.json({ message: "No encontrado" });
  }
  res.json(result);
});

app.post("/product/create", (req, res) => {
  products.push({ ...req.body, id: products.length + 1 });
  res.send("Producto creado");
});

app.put("/product/edit/:id", (req, res) => {
  res.send("Producto Actualizado");
});

app.delete("/product/delete/:id", (req, res) => {
  const result = products.find((e) => {
    return e.id === parseInt(req.params.id);
  });
  if (!result) {
    return res.json({ mesasge: "No encontrado" });
  }

/*   let productFind = parseInt(req.params.id);
  let newProduc = [];

  for (let i = 1; i < products.length; i++) {
    if (products[i].id !== productFind) {
      newProduc.push(products[i]);
    }
  }

  products = newProduc; */

  products = products.filter((p) => {
    p.id !== parseInt(req.params.id);
  });

  res.send("Producto Eliminado");
});

app.listen(3000);

console.log(`Server running on port ${3000}`);
