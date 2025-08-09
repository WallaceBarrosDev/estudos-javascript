import productModel from "./models/ProductModel.js";
import ProductService from "./services/ProductService.js";
import {question, questionNumber} from "./services/readlineService.js";
import WareHouseService from "./services/WareHouseService.js";

async function main() {
  //console.clear();

  //const name = await question('Digite o nome do armazem: ');
  //const price = await questionNumber('Digite o preço do produto: ');

  //await WareHouseService.create(name)
  //await ProductService.create(name, price);
  //console.log(`O produto de nome: ${name}, foi criado`);
  //WareHouseService.show();



  //const id = await question('Digite o id do produto que vai ser deletado: ');

  //await WareHouseService.delete(id)
  await WareHouseService.show()

}

main();
