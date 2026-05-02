import express from "express";
import { InMemoryProductRepository } from "./infrastructure/repositories/InMemoryProductRepository";
import { CreateProduct } from "./application/use-cases/CreateProduct";
import { GetProducts } from "./application/use-cases/GetProducts";
import { UpdateStock } from "./application/use-cases/UpdateStock";
import { ProductController } from "./interfaces/http/ProductController";

const app = express();
app.use(express.json());

// Dependency injection
const repo = new InMemoryProductRepository();
const createProduct = new CreateProduct(repo);
const getProducts = new GetProducts(repo);
const updateStock = new UpdateStock(repo);

const controller = new ProductController(
  createProduct,
  getProducts,
  updateStock
);

// Routes
app.post("/products", controller.create);
app.get("/products", controller.getAll);
app.put("/products/:id/stock", controller.updateStockHandler);

export default app;