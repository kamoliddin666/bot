import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {


  const app = await NestFactory.create(AppModule);

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`🚀 Server ${port} portda ishga tushdi`);
  console.log(`🤖 Bot token: ${process.env.TELEGRAM_BOT_TOKEN ? 'OK' : 'NOT FOUND'}`);
}
bootstrap();
