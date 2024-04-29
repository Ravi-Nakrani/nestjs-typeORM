import { classValidatorPipe } from './../../validator/pipe';
import { User } from './../../models/user.model';
import { Body, Controller, Get, Post, Query, Res, UseGuards, UsePipes, ValidationPipe } from "@nestjs/common";
import { UserService } from "./user.service";
import { UserDTO } from './user.dto';
import { VerifiedGuard } from 'validator/guard';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService){}  //we didn't use @Inject(UserService) because token ,which is define at module providers, is same as class here.

    @Get('all-users')
    async findAllUsers() : Promise<User[]>{
        return await this.userService.findAllUsers();
    }

    @Post('create')
    // @UsePipes(new classValidatorPipe(UserDTO))
    @UsePipes(new ValidationPipe())
    // async createUser(@Body(new ValidationPipe()) userData : UserDTO ) {
    async createUser(@Body() userData : UserDTO ) {
        console.log("userData: " , userData)
        return await this.userService.createUser(userData);
    }

    @Get('db-query')
    async performQuery() {
        return await this.userService.performQuery();
    }

    @Get('guard')
    @UseGuards(VerifiedGuard)
    async guardForVerified(@Query('id') userId) {
        return await this.userService.isVerified(userId)
    }
}