export interface Product {
  name: string,
  price: number
}

export default class ProductModel {
  constructor(
    private readonly name: string, 
    private price: number

  ) { }

  public get infos(): Product {
    return {
      name: this.name,
      price: this.price
    }
  }
}
