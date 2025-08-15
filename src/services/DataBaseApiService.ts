import {mkdir, readFile, writeFile} from "fs/promises";
import {dirname} from "path";

interface HasId {
  get id(): string;
}

export default class DataBaseApiService {
  public static async getTable(path: string) {
    await mkdir(dirname(path), { recursive: true });
    const fileText = await readFile(path, 'utf8').catch(() => '[]');
    return JSON.parse(fileText)
  }

  public static async postNewItem<T>(myTable: Array<T>, newItem: T, path: string) {
    myTable.push(newItem);
    await writeFile(path, JSON.stringify(myTable, null, 2), 'utf8');
  }

  public static async postDeleteItem<T extends HasId>(myTable: Array<T>, itemId: string, path: string) {
    const newTable = myTable.filter(item => item.id !== itemId);
    await writeFile(path, JSON.stringify(newTable, null, 2), 'utf8');
  }
}
