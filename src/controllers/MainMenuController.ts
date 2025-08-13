import MainMenuView from "../views/MainMenuView.js";

export default class MainMenuController {
  public static async index() {
    let condition;
    do {
      condition = await MainMenuView.index();
      await MainMenuView.switchResponse(condition);
    } while(condition !== 'sair')
  }
}
