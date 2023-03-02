import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "models/user.model";
import { Repository } from "typeorm";

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>
    ) { }

    async findAllUsers() : Promise<User[]> {
        return await this.userRepository.find();
    }

    async createUser(userData) {
        try {
            let user = new User();
            Object.assign(user, userData);
            return await this.userRepository.save(user);
        } catch (error) {
            throw new HttpException({success : true, error : error.message, status : HttpStatus.OK}, HttpStatus.OK)
        }
    }
}
