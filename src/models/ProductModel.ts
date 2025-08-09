import { randomUUID } from "crypto";

export interface Product {
  id: string,
  name: string,
  price: number
}

export default class productModel {
  private readonly _id: string = randomUUID();

  constructor(
    private readonly _name: string,
    private _price: number
  ) { };

  public get id() {
    return this._id
  }

  public get name() {
    return this._name
  }

  public get price() {
    return this._price
  }

  public set price(newPrice: number) {
    this._price = newPrice
  }

  public ToJson(): Product {
    return {
      id: this._id,
      name: this._name,
      price: this._price
    }
  }
}
