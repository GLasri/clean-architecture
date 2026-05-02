export class Product {
  constructor(
    public id: string,
    public name: string,
    public quantity: number
  ) {}

  updateStock(quantity: number) {
    if (quantity < 0) {
      throw new Error("Stock cannot be negative");
    }
    this.quantity = quantity;
  }
}