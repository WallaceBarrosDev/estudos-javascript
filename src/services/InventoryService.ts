export default class InventoryService {
  private static readonly _path = './src/db/inventoryTable.json';

  public static async create(name: string) {



    /*
       const warehouseTable = await DataBaseApiService.getTable(this._path);
       const newWareHouse = new WareHouseModel(name);
       DataBaseApiService.postNewItem(warehouseTable, newWareHouse, this._path);
       */
  }

  /*
     public static async show() {
     const warehouseTable = await DataBaseApiService.getTable(this._path);

     console.log(warehouseTable);
     }

     public static async delete(id: string) {
     const productTable = await DataBaseApiService.getTable(this._path);

     await DataBaseApiService.postDeleteItem(productTable, id, this._path);
     }
     */
}
