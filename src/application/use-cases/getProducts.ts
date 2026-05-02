import { ProductRepository } from "../../domain/repositories/ProductRepository";

export class GetProducts {
  constructor(private repo: ProductRepository) {}

  async execute() {
    return this.repo.findAll();
  }
}