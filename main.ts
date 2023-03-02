import {NestFactory} from "@nestjs/core"
import { AppModule } from "app.module"
import * as dotenv from "dotenv";
import { LoggingInterceptor } from "utils/interceptor";
dotenv.config();

const bootstrap = async () => {
    try {
        const app = await NestFactory.create(AppModule, {abortOnError : false})
        app.useGlobalInterceptors(new LoggingInterceptor())
        await app.listen(process.env.PORT)
        console.log("Server listening on port " + process.env.PORT);
        
    } catch (error) {
        console.log("Error: Cannot start Server", error)
    }
}

bootstrap()