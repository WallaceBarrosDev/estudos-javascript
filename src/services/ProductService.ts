import ProductModel from "../models/ProductModel.js";
import DataBaseApiService from "./DataBaseApiService.js";

export default class ProductService {
  private static readonly _path: string = './src/db/productTable.json';

  public static async create(name: string, price: number = 0) { 
    const productTable = await DataBaseApiService.getTable(this._path); 
    const newProduct = new ProductModel(name, price);

    DataBaseApiService.postNewItem(productTable, newProduct, this._path);
  }

  public static async show() {
    const productTable = await DataBaseApiService.getTable(this._path);

    console.log(productTable);
  }

  public static async delete(id: string) {
    const productTable = await DataBaseApiService.getTable(this._path);

    await DataBaseApiService.postDeleteItem(productTable, id, this._path);
  }
}
