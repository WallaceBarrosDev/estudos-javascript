import WareHouseModel from "../models/WareHouseModel.js";
import DataBaseApiService from "./DataBaseApiService.js";

export default class WareHouseService {
  private static readonly _path = './src/db/warehouseTable.json';

  public static async create(name: string) {
    const warehouseTable = await DataBaseApiService.getTable(this._path);
    const newWareHouse = new WareHouseModel(name);
    DataBaseApiService.postNewItem<WareHouseModel>(warehouseTable, newWareHouse, this._path);
  }

  public static async show() {
    const warehouseTable = await DataBaseApiService.getTable(this._path);

    console.log(warehouseTable);
  }

  public static async getWarehouse() {
    const warehouseTable = await DataBaseApiService.getTable(this._path);
    return warehouseTable[0];
  }

  public static async delete(id: string) {
    const productTable = await DataBaseApiService.getTable(this._path);

    await DataBaseApiService.postDeleteItem<WareHouseModel>(productTable, id, this._path);
  }
}
