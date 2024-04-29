import { PostsService } from './../posts/posts.service';
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Address } from "models/address.model";
import { User } from "models/user.model";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";

const userService = {
    findAllUsers() {
        return "userService provider with useValue method"
    }
}

export class UserUseClass {
    async findAllUsers() {
        return "UserUseClass method"
    }
}

@Module({
    imports : [TypeOrmModule.forFeature([User,Address])],
    controllers : [UserController],
    providers : [
        {
            provide : UserService,
            // useValue : userService,
            // useClass : UserUseClass,
            useClass : UserService,
        }
    ],
})
export class UserModule {}