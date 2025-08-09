import { randomUUID } from "crypto";

export default class ProductModel {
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
}
