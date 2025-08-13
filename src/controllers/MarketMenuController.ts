import ProductService from "../services/ProductService.js";
import MarketMenuView from "../views/MarketMenuView.js";

export default class MarketMenuController {
  public static async index() {
    let condition: string;

    do {
      const tableProducts = await ProductService.show();
      condition = await MarketMenuView.index(tableProducts);
      MarketMenuView.switchResponse(condition, tableProducts.length);
    } while(condition !== 'voltar')
  }
}
