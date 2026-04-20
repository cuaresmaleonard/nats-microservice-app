import {Controller} from '@nestjs/common';
import {AppService} from './app.service';
import {MessagePattern} from "@nestjs/microservices";

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {
  }

  @MessagePattern({cmd: 'hello_world'})
  getHello(): string {
    //return this.appService.getHello();
    return "Hello from microservice!";
  }
}
