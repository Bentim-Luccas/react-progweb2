// Serviço que fornece a mensagem usada pelo endpoint raiz.
import { Injectable } from '@nestjs/common';

// @Injectable permite que o NestJS gerencie este serviço como provider e o injete onde for solicitado.
@Injectable()
export class AppService {
  // A saudação é um texto fixo e pode ser retornada sem consultar o banco.
  getHello(): string {
    return 'Hello World!';
  }
}
