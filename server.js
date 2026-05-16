const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

// Dummy Database
const products = [
  {
    id: 1,
    title: "iPhone 15",
    price: 200000,
    description: "Latest Apple Phone"
  },
  {
    id: 2,
    title: "Samsung Galaxy S24",
    price: 180000,
    description: "Flagship Android Phone"
  },
  {
    id: 3,
    title: "MacBook Air M2",
    price: 350000,
    description: "Lightweight Apple Laptop"
  },
  {
    id: 4,
    title: "Dell XPS 13",
    price: 300000,
    description: "Premium Windows Laptop"
  },
  {
    id: 5,
    title: "Sony WH-1000XM5",
    price: 65000,
    description: "Noise Cancelling Headphones"
  },
  {
    id: 6,
    title: "Apple Watch Series 9",
    price: 120000,
    description: "Smartwatch with health tracking"
  },
  {
    id: 7,
    title: "iPad Pro",
    price: 220000,
    description: "Professional Apple Tablet"
  },
  {
    id: 8,
    title: "Canon EOS R50",
    price: 210000,
    description: "Mirrorless Camera"
  },
  {
    id: 9,
    title: "PlayStation 5",
    price: 160000,
    description: "Gaming Console"
  },
  {
    id: 10,
    title: "Nike Air Jordan",
    price: 45000,
    description: "Premium Sneakers"
  }
]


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