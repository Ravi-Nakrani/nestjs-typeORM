import { Body, Controller, Get, HttpException, Post, Query } from "@nestjs/common";
import { GroupService } from "./groups.service";

@Controller('groups')
export class GroupsController {
    constructor(private readonly groupService : GroupService){}

    @Post('create')
    async createGroup(@Body() groupData) {
        return await this.groupService.createGroup(groupData);
    }

    @Get('groups-by-userId')
    async getGroupByUserId(@Query('userId') userId) {
        if(!userId) throw new HttpException({success : true, error : "Please provide userId as query parameter", status:200}, 200)
        return await this.groupService.getGroupByUserId(userId)
    }
}