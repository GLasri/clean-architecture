import { ProductRepository } from "../../domain/repositories/ProductRepository";
import { Product } from "../../domain/entities/Product";
import { v4 as uuidv4 } from "uuid";

export class CreateProduct {
  constructor(private repo: ProductRepository) {}

  async execute(name: string, quantity: number) {
    const product = new Product(uuidv4(), name, quantity);
    await this.repo.save(product);
    return product;
  }
}