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

  public static async switchResponse(condition: string, tableProductsSize: number) {
    console.clear();
    /*switch(result) {
      case 'voltar': colorText('voltando ...', 'verde'); break;
      default: colorText('valor invalido', 'vermelho'); break;
      }*/

    if (parseInt(condition) >= 0 && parseInt(condition) <= tableProductsSize) {
      console.log('entendo no id: ' + condition);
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
