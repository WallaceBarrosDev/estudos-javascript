export interface ProductsBox {
  name: string,
  amount: number,
  price: number
}

export default class ProductsBoxModels {
  constructor(
    private readonly name: string, 
    private amount: number, 
    private readonly price:number
  ) { }

  public get infos(): ProductsBox {
    return {
      name: this.name,
      amount: this.amount,
      price: this.price,
    }
  }
}
