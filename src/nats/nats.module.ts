import {Module} from '@nestjs/common';
import {ClientsModule, Transport} from "@nestjs/microservices";
import * as process from "process";
import 'dotenv/config';

const natsClientModule = ClientsModule.register([
  {
    name: 'NATS_SERVICE',
    transport: Transport.NATS,
    options: {
      servers: process.env.NATS_SERVERS
    }
  }
]);

@Module({
  imports: [natsClientModule],
  exports: [natsClientModule]
})
export class NatsModule {}
