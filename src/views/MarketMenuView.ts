import ProductMenuController from '../controllers/PorductMenuController.js';
import ProductModel from '../models/ProductModel.js';
import colorText from '../services/ColorTextService.js';
import { question } from '../services/readlineService.js';

export default class MarketMenuView {
  public static async index(tableProducts: Array<ProductModel>): Promise<string> {
    colorText(`\n<== Bem vindo ao Mercado ==>\n`, 'azul');
    console.log(`===========================`);
    console.log('| ID |   Nome   |  Preço  |')
    this.showProducts(tableProducts)
    console.log('ou digte: voltar')
    console.log(`======================`);
    return await question('Selecione uma opção: ');
  }

  public static async switchResponse(condition: string, tableProducts: Array<ProductModel>) {
    console.clear();
    const id =  parseInt(condition)

    if (id >= 0 && id < tableProducts.length) {
      await ProductMenuController.index(tableProducts[id]);
      return
    } 

    if (condition === 'voltar') {
      colorText('voltando ...', 'verde');
      return
    }

    colorText('valor invalido', 'vermelho');
  }

  private static showProducts(tableProducts: Array<ProductModel>) {
    tableProducts.map((product: ProductModel, id: number) => {
      console.log(`| ${id} | ${product.name} | R$ ${product.price.toFixed(2)} |`);
    })
  }

}
