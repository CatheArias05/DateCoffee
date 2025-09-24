import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerGlobal implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Se Captura la fecha y hora actual
    const date = new Date();
    const fecha = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
    const hora = `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
    
    // Se registra la petición con método, fecha y hora
    console.log(`Estas ejecutando el método ${req.method}, en la fecha ${fecha} a las ${hora}`);
    

    next();
  }
}