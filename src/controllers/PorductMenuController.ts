import ProductModel from '../models/ProductModel.js';
import ProductMenuView from '../views/ProductMenuView.js'

export default class ProductMenuController {
  public static async index(product: ProductModel) {
    let condition: string;

    do {
      condition = await ProductMenuView.index(product)
      await ProductMenuView.switchResponse(condition, product)
    } while (condition !== 'voltar')
  }
}
