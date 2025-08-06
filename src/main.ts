import { question } from "./services/readlineService.js";

async function main() {
  const nome = await question('Digite seu nome: ');
  console.log(`Olá, ${nome}!`);

}

console.clear();
main();
