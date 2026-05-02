import { Request, Response } from "express";
import { CreateProduct } from "../../application/use-cases/CreateProduct";
import { GetProducts } from "../../application/use-cases/GetProducts";
import { UpdateStock } from "../../application/use-cases/UpdateStock";

export class ProductController {
  constructor(
    private createProduct: CreateProduct,
    private getProducts: GetProducts,
    private updateStock: UpdateStock
  ) {}

  create = async (req: Request, res: Response) => {
    const { name, quantity } = req.body;
    const product = await this.createProduct.execute(name, quantity);
    res.json(product);
  };

  getAll = async (_: Request, res: Response) => {
    const products = await this.getProducts.execute();
    res.json(products);
  };

  updateStockHandler = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { quantity } = req.body;
    const product = await this.updateStock.execute(id, quantity);
    res.json(product);
  };
}