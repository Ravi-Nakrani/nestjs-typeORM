import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Posts } from "models/posts.model";
import { User } from "models/user.model";
import { Repository } from "typeorm";

@Injectable()
export class PostsService {
    constructor(
        @InjectRepository(Posts)
        private postsRepository: Repository<Posts>,
        @InjectRepository(User)
        private userRepository: Repository<User>
    ){}

    async getAllPosts() {
        return await this.postsRepository.find({relations : {user : true}});
    }

    async createPosts(postData, userId) {
        const posts  = new Posts();
        Object.assign(posts, postData);

        const user = await this.userRepository.findOneByOrFail({id : userId})
        posts.user = user;

        return await this.postsRepository.save(posts);
    }

    async getAllPostsByUserId(userId) {
        return this.userRepository.findOneOrFail({where : {id : userId}, relations : {posts : true}})
    }
}