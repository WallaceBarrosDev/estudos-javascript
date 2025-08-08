import {question} from "./services/readlineService";

const name = question('Qual seu nome ? ');

console.log(`Olá ${name}, bem vindo ao sistema`);
