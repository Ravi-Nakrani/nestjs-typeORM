import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Address } from "models/address.model";
import { User } from "models/user.model";
import { AddressController } from "./address.controller";
import { AddressService } from "./address.service";

@Module({
    imports : [TypeOrmModule.forFeature([Address,User])],
    controllers : [AddressController],
    providers : [AddressService],
})
export class AddressModule {}