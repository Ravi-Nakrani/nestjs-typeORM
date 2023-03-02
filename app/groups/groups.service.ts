import { Repository } from 'typeorm';
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from 'models/user.model';
import { Groups } from 'models/groups.model';

@Injectable()
export class GroupService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        @InjectRepository(Groups)
        private groupsRepository: Repository<Groups>

    ){}

    async createGroup(groupData) {
        const group = new Groups();
        group.name = groupData.name;
        group.members = [];

        groupData.members.forEach(async (userId) => {
            const user = await this.userRepository.findOneBy({id : userId});
            group.members.push(user);
        })

        return await this.groupsRepository.save(group);
    }

    async getGroupByUserId(userId) {
        // return await this.groupsRepository.find({where : {members : { id : userId}}})
        return await this.groupsRepository.find({relations : {members : true}})
    }
}