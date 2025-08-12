import MainMenuView from "../views/mainMenuView.js"

export default class MainMenuController {
  public static async index() {
    let condition;
    do {
      condition = await MainMenuView.index();
      MainMenuView.switchResponse(condition);
    } while(condition !== 'sair')
  }
}
