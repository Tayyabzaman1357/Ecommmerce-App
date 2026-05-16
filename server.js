const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

// Dummy Database
let products = [
  {
    id: 1,
    title: "iPhone 15",
    price: 200000,
    description: "Latest Apple Phone"
  }
];


// READ ALL PRODUCTS
app.get("/products", (req, res) => {
  res.json(products);
});


// CREATE PRODUCT
app.post("/products", (req, res) => {

  const newProduct = {
    id: Date.now(),
    title: req.body.title,
    price: req.body.price,
    description: req.body.description
  };

  products.push(newProduct);

  res.json({
    message: "Product Added",
    product: newProduct
  });

});


// UPDATE PRODUCT
app.put("/products/:id", (req, res) => {

  const id = Number(req.params.id);

  products = products.map((product) => {

    if (product.id === id) {

      return {
        ...product,
        title: req.body.title,
        price: req.body.price,
        description: req.body.description
      };

    }

    return product;

  });

  res.json({
    message: "Product Updated"
  });

});


// DELETE PRODUCT
app.delete("/products/:id", (req, res) => {

  const id = Number(req.params.id);

  products = products.filter((product) => product.id !== id);

  res.json({
    message: "Product Deleted"
  });

});


app.listen(PORT, () => {
  console.log(`Server Running On http://localhost:${PORT}`);
});