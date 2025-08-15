import colorText from '../services/ColorTextService.js'
import ProductModel from '../models/ProductModel.js'
import { question, questionNumber } from '../services/readlineService.js'
import InventoryModel from '../models/InventoryModel.js';
import WareHouseService from '../services/WareHouseService.js';
import WareHouseModel from '../models/WareHouseModel.js';
import InventoryService from '../services/InventoryService.js';

export default class ProductMenuView {

  public static async index(product: ProductModel): Promise<string> {
    colorText(`\n==> Menu produto <==\n`, 'azul');
    console.log(`Nome: ${product.name}`);
    console.log(`Preço: ${product.price}`);
    console.log('\n===========================\n')
    console.log('1 -> comprar');
    console.log('ou digite: voltar');
    return await question('\nSelecione uma opção: ');
  }

  public static async switchResponse(condition: string, product: ProductModel) {
    switch(condition) {
      case '1' :
        await this.sell(product);
      break;

      case 'voltar':
        colorText('voltando ...', 'verde');
      break;

      default:
        colorText('Valor invalido', 'vermelho');
    }
  }

  private static async sell(product: ProductModel) {

    const amout = await this.defineAmout() as number;
    console.log('preço total: ' + amout*product.price)
    console.log('1 -> Confirmar Comprar');
    console.log('2 -> Cancelar Comprar');
    const condition = await question('Selecione uma opção: ');

    if(condition === '1') {
      colorText('compra confirmada ...', 'verde')

      const warehouse = await WareHouseService.getWarehouse() as WareHouseModel;
      const newInventory = new InventoryModel(warehouse.id, product.id, amout);
      InventoryService
      return 
    }

    colorText('Compra cancelada ...', 'vermelho');
  }

  private static async defineAmout() {
    const amout = await questionNumber('Digite a quantidade: ');
    if (Number.isNaN(amout)) {
      console.clear()
      colorText('Valor invalido, compra cancelada', 'vermelho')
      return
    }

    return amout
  }
}
