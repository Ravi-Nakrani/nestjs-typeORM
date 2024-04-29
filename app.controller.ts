import { Controller, Get, Inject } from "@nestjs/common";
import { AppService } from "app.service";

@Controller("app")
export class AppController {

    constructor(private readonly appService : AppService ){}

    @Get("server")
    getServer() {
        return this.appService.getServer();
    }

    @Get('lazy')
    lazyLoadModule(){
        return this.appService.lazyModule();
    }
}