import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.model";

@Entity()
export class Groups {
    @PrimaryGeneratedColumn()
    id : string;

    @Column()
    name : string;

    @ManyToMany(() => User, (user) => user.groups)
    @JoinTable()
    members : User[];
}
