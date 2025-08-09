import { randomUUID } from "crypto";

export default class WareHouseModel {
  private readonly _id: string = randomUUID();
  private readonly _size: number = 10;
  private _occupiedSize: number = 0;

  constructor( private _name: string ) {}

  public get id() {
    return this._id
  }

  public get name() {
    return this._name
  }

  public get size() {
    return this._size
  }

  public get occupiedSize() {
    return this._occupiedSize
  }
}
