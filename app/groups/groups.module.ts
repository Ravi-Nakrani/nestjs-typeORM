import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Groups } from "models/groups.model";
import { User } from "models/user.model";
import { GroupsController } from "./groups.controller";
import { GroupService } from "./groups.service";

@Module({
    imports : [TypeOrmModule.forFeature([User, Groups])],
    controllers : [GroupsController],
    providers : [GroupService],
})
export class GroupModule {}