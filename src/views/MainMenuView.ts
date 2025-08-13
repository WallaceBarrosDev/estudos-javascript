import MarketMenuController from "../controllers/MarketMenuController.js";
import colorText from "../services/ColorTextService.js";
import {question} from "../services/readlineService.js";

export default class MainMenuView {
  private static readonly _unavailableMenu = (text: string) => colorText(`${text} não está disponivel no momento`, 'vermelho');

  public static async index(): Promise<string> {
    console.log(`<== Menu Principal ==>`);
    console.log(`======================`);
    console.log(`1 -> Mercado`);
    console.log(`2 -> Deposito`);
    console.log(`3 -> Loja`);
    console.log('ou digte: sair')
    console.log(`======================`);
    return await question('Selecione uma opção: ');
  }

  public static async switchResponse(result: string) {
    console.clear();
    switch(result) {
      case '1': await MarketMenuController.index(); break;
      case '2': this._unavailableMenu('Deposito'); break;
      case '3': this._unavailableMenu('Loja'); break;
      case 'sair': colorText('saindo ...', 'verde'); break;
      default: colorText('valor invalido', 'vermelho'); break;
    }
    console.log('\n');
  }
}
