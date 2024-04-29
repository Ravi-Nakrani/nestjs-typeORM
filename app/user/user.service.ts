import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Posts } from "models/posts.model";
import { User } from "models/user.model";
import { DataSource, IsNull, Like, Not, Repository } from "typeorm";

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>
    ) { }

    async findAllUsers(): Promise<User[]> {
        return await this.userRepository.find();
    }

    async isVerified(userId) {
        // return await this.userRepository.findOne({where : {id : 1}, select : ["verified"]})
        return await this.userRepository.findOne({where : {id : userId}})
    }

    async createUser(userData) {
        try {
            let user = new User();
            Object.assign(user, userData);
            return await this.userRepository.save(user);
        } catch (error) {
            throw new HttpException({ success: true, error: error.message, status: HttpStatus.OK }, HttpStatus.OK)
        }
    }

    async performQuery() {
        // return await this.userRepository.query('SELECT * FROM user RIGHT JOIN address ON `user.addressId` = `address.id`'); //not working
        // return await this.userRepository.query('SELECT * FROM `user` u RIGHT JOIN address a ON u.addressId = a.id;');
        // return await this.userRepository.query('SELECT * FROM `user` RIGHT JOIN address ON user.addressId = address.id ;')
        return await this.userRepository.query("SELECT * FROM `user` WHERE location IS NOT NULL")

        // return await this.userRepository.findAndCount({where : {isActive : true}})
        // const user =  this.userRepository.create();

        // return await this.userRepository.count({where : {address : IsNull()}})
        // return await this.userRepository.countBy({address : Not(IsNull())});

        // return await this.userRepository.delete({id : 13})
        // return await this.userRepository.remove()

        // return await this.userRepository.exist({where : {firstName : 'Naruto'}})

        // return await this.userRepository.insert({
        //     firstName : "Madara",
        //     lastName : "Uchiha",
        //     email : "ghost_of_uchiha@gmail.com",
        //     password : "Infinite_Sukoyomi",
        // })

        // return await this.userRepository.increment({id : 10}, "count", 5)
        // return await this.userRepository.decrement({id : 6}, "count", 3)
        // return await this.userRepository.maximum("count", {address : IsNull()});
        // return await this.userRepository.minimum('count');

        // return await this.userRepository.preload({id : 6})

        // return await this.userRepository.softDelete({id : 11})
        // return await this.userRepository.restore({id : 11})

        // return await this.userRepository.sum('count')

        // return await this.userRepository.update({id : 4}, {count : 27})
        // return await this.userRepository.upsert({
        //     id: 1, firstName: "Naruto", lastName: "Uzamaki", email: "unpredictable_knucklehead_ninja@gmail.com", password : "kurama_ninetail"
        // }, ["id"])

        // return await this.userRepository.createQueryBuilder('user').where({ firstName : Like("_a%")}).getMany()
        // return await this.userRepository.createQueryBuilder('user').where("user.id = :userId", {userId : 2}).getOne()

        // return await this.userRepository.createQueryBuilder().from(User, "u").select(['u.id','u.firstName','u.lastName',]).getMany();

        // return await this.userRepository.createQueryBuilder().from("user","u").select("u").getMany()
        // return await this.userRepository.createQueryBuilder().from("user","u").select("u").limit(10).skip(5).getMany()
        
        // return await this.userRepository.createQueryBuilder('user').where({ firstName : Like("_a%")}).getExists()

        // return await this.userRepository.createQueryBuilder().relation(User,"posts").of({id : 1}).loadMany();

        // return await this.userRepository.createQueryBuilder().where({ count : 11}).cache(5000).getMany() // cache result for 5 seconds, default 1 second

        // return await this.userRepository.createQueryBuilder("user")
        // .leftJoinAndSelect("user.posts", "posts").leftJoinAndSelect("user.groups", "groups").leftJoinAndSelect("user.address", "address")
        // .getMany()

        // return await this.userRepository.createQueryBuilder('user').leftJoin("user.posts", "posts").getMany()
    }
}
