export type Colors = 'vermelho' | 'verde' | 'amarelo' | 'azul';

export default function colorText(text: string, color: Colors) {
  switch (color) {
    case 'vermelho':
      console.log(`\x1b[31m${text}\x1b[0m`);break

        case 'verde':
          console.log(`\x1b[32m${text}\x1b[0m`);
            break;

            case 'amarelo':
              console.log(`\x1b[33m${text}\x1b[0m`);
                break;

                case 'azul':
                  console.log(`\x1b[34m${text}\x1b[0m`);
                    break;

                    default:
                      console.log('cor invalida');
                    break;
  }
}
