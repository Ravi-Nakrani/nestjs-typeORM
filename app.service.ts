import { Injectable } from "@nestjs/common";
import * as dotenv from "dotenv";
dotenv.config()

@Injectable()
export class AppService {
    getServer() {
        return `Server is running on port :${process.env.PORT}`;
    }
}