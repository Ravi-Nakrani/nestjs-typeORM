import { User } from './../../models/user.model';
import { Body, Controller, Get, Post } from "@nestjs/common";
import { UserService } from "./user.service";

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService){}

    @Get('all-users')
    async findAllUsers() : Promise<User[]>{
        return await this.userService.findAllUsers();
    }

    @Post('create')
    async createUser(@Body() userData ) {
        return await this.userService.createUser(userData);
    }

    @Get('db-query')
    async performQuery() {
        return await this.userService.performQuery();
    }
}