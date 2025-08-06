export interface BoxInventory {
  name: string,
  boxes: Array<string>,
  maximumCapacity: number
}

export default class BoxInventoryModule {
  private boxes: Array<string> = [];
  private readonly maximumCapacity: number = 10;

  constructor(private readonly name: string) { }

  public get infos(): BoxInventory {
    return {
      name: this.name,
      boxes: [...this.boxes],
      maximumCapacity: this.maximumCapacity
    }
  }

}
