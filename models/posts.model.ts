import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.model";

@Entity()
export class Posts {
    @PrimaryGeneratedColumn()
    id : number;

    @Column()
    title : string;

    @Column()
    body : string;

    @ManyToOne(() => User, (user) => user.posts)
    user : User;

}