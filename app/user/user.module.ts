import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Address } from "models/address.model";
import { User } from "models/user.model";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";

@Module({
    imports : [TypeOrmModule.forFeature([User,Address])],
    controllers : [UserController],
    providers : [UserService],
})
export class UserModule {}