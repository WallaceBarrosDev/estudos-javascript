import {mkdir, readFile, writeFile} from "fs/promises";
import productModel, {Product} from "../models/ProductModel.js";
import {dirname} from "path";

export default class ProductService {
  private static readonly _path: string = './src/db/productTable.json';

  public static async create (name: string, price: number = 0) {
    const newProduct = new productModel(name, price);

    await mkdir(dirname(this._path), { recursive: true });
    const fileText = await readFile(this._path, 'utf8').catch(() => '[]');
    const productTable = JSON.parse(fileText) as Array<Product>;

    productTable.push(newProduct.ToJson());

    await writeFile(this._path, JSON.stringify(productTable, null, 2), 'utf8');
  }
}
