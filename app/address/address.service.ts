import { Repository } from 'typeorm';
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Address } from "models/address.model";
import { User } from 'models/user.model';

@Injectable()
export class AddressService {

    constructor(
        @InjectRepository(Address)
        private addressRepository: Repository<Address>,
        @InjectRepository(User)
        private userRepository: Repository<User>
    ){}

    async findAllAddress() {
        return await this.addressRepository.find();
    }

    async addAddress(addressData, userId) {
        let address = new Address();
        Object.assign(address, addressData);
        
        // await this.addressRepository.save(address); if cascade is true then this will not needed as address will be saved in the database when user is saved
        const user = await this.userRepository.findOneOrFail({where : {id : userId}}); 

        if(user.address){
            address.id = user.address.id;
        }
        user.address = address;
        
        return await this.userRepository.save(user);
    }
}