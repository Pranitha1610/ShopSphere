import products from "../data/Products";

export const getProducts = async () => {
  return products;
};

export const getProductById = async (id) => {
  return products.find(
    (product) => product.id === Number(id)
  );
};