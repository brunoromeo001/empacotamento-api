import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { PedidosModule } from './pedidos/pedidos.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('API Empacotamento')
    .setDescription('API que calcula as caixas ideais para pedidos')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config, {
    include: [PedidosModule],
  });
  

  SwaggerModule.setup('doc', app, document);
  await app.listen(3000);
}
bootstrap();
