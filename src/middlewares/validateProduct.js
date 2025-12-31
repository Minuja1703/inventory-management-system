const validateProduct = (req, res, next) => {
  const { productId, productName, description, stock } = req.body;
  if (
    productId === undefined ||
    productName === undefined ||
    description === undefined ||
    stock === undefined
  ) {
    return res
      .status(400)
      .send("Product Id, Product Name, Description and Stock are required.");
  }
  next();
};

module.exports = validateProduct;
