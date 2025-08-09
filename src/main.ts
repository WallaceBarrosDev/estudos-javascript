import productModel from "./models/ProductModel.js";
import ProductService from "./services/ProductService.js";
import {question, questionNumber} from "./services/readlineService.js";

async function main() {
  console.clear();

  const name = await question('Digite o nome do produto: ');
  const price = await questionNumber('Digite o preço do produto: ');

  await ProductService.create(name, price);

  console.log(`O produto de nome: ${name}, foi criado`);
}

main();
