import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import 'dotenv/config';
import * as process from 'process';
import { RPCCustomExceptionFilter } from './exceptions/rpc-filter-exception';

async function bootstrap() {
  console.log('Bootstrap microservice starting');
  try {
    const app = await NestFactory.createMicroservice<MicroserviceOptions>(
      AppModule,
      {
        transport: Transport.NATS,
        options: {
          servers: process.env.NATS_SERVERS,
        },
      },
    );
    app.useGlobalFilters(new RPCCustomExceptionFilter());
    await app.listen();
    console.log('Microservice listening (NATS):', process.env.NATS_SERVERS);
  } catch (err) {
    console.error('Microservice bootstrap error:', err);
    process.exit(1);
  }
}

bootstrap();
