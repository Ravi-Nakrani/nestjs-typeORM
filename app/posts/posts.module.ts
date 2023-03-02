import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Posts } from "models/posts.model";
import { User } from "models/user.model";
import { PostsController } from "./posts.controller";
import { PostsService } from "./posts.service";

@Module({
    imports : [TypeOrmModule.forFeature([User, Posts])],
    controllers : [PostsController],
    providers : [PostsService],
})
export class PostModule {}