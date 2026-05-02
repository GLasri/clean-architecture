import { ProductRepository } from "../../domain/repositories/ProductRepository";

export class UpdateStock {
  constructor(private repo: ProductRepository) {}

  async execute(id: string, quantity: number) {
    const product = await this.repo.findById(id);
    if (!product) throw new Error("Product not found");

    product.updateStock(quantity);
    await this.repo.save(product);

    return product;
  }
}