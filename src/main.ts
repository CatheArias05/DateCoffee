import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { LoggerGlobal } from './middlewares/loggerGlobal';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Configurarcion del logger global
  app.use(new LoggerGlobal().use);
  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
