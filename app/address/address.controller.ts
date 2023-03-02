import { Body, Controller, Get, HttpException, Param, Post } from "@nestjs/common";
import { AddressService } from "./address.service";

@Controller('address')
export class AddressController {
    constructor(private readonly addressService: AddressService){}

    @Get('all')
    async getAllAddress() {
        return await this.addressService.findAllAddress();
    }

    @Post('create/:userId')
    async addAddress(@Body() addressData, @Param('userId') userId) {
        if (!userId) throw new HttpException({success : true, error : "Provide userId as param", status : 200},200);
        return await this.addressService.addAddress(addressData, userId);
    }
}