import { UserService } from 'app/user/user.service';
import { Injectable } from "@nestjs/common";
import { LazyModuleLoader } from "@nestjs/core";
import * as dotenv from "dotenv";
dotenv.config()

@Injectable()
export class AppService {
    constructor(private lazyModuleLoader : LazyModuleLoader){}

    getServer() {
        return `Server is running on port :${process.env.PORT}`;
    }

    async lazyModule() {
        const {UserModule} = await import("./app/user/user.module");
        const userModule = await this.lazyModuleLoader.load(()=> UserModule);
        const userService = userModule.get(UserService);
        return await userService.isVerified(1);
    }
}