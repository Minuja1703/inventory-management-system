const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../products.json");

//Function to read data from product.json file
const readProductsFromFile = () => {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
};

//Adding a new Product
exports.createProduct = (req, res) => {
  const products = readProductsFromFile();

  const { productId, productName, description, stock } = req.body;
  const product = { productId, productName, description, stock };
  products.push(product);

  //Writing data to product.json file
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));

  res.status(201).json(product);
};

//Viewing all the Products
exports.getAllProducts = (req, res) => {
  const products = readProductsFromFile();
  res.json(products);
};

//Updating an existing Product
exports.updateProductById = (req, res) => {
  const products = readProductsFromFile();

  const product = products.find((p) => {
    return p.productId === parseInt(req.params.id);
  });

  if (!product) return res.status(404).send("Product not found.");

  const { productName, description, stock } = req.body;

  if (productName) {
    product.productName = productName;
  }

  if (description) {
    product.description = description;
  }

  if (stock) {
    product.stock = stock;
  }

  //Writing data to product.json file
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));

  res.json(product);
};

//Deleting a Product
exports.deleteProductById = (req, res) => {
  const products = readProductsFromFile();

  const index = products.findIndex((p) => {
    return p.productId === parseInt(req.params.id);
  });

  if (index === -1) return res.status(404).send("Product not found.");

  products.splice(index, 1);

  //Writing data to product.json file
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));

  res.status(204).send();
};
