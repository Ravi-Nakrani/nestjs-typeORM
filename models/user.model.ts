import { Groups } from './groups.model';
import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Address } from "./address.model";
import { Posts } from "./posts.model";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column({unique : true})
    email : string;

    @Column()
    password : string;

    @Column({ default: true })
    isActive: boolean;

    @OneToOne(() => Address, (address) => address.user, {cascade : true, eager : true})
    @JoinColumn()
    address : Address;

    @OneToMany(() => Posts, (posts) => posts.user, {cascade : true})
    posts : Posts[];

    @ManyToMany(() => Groups, (groups) => groups.members)
    groups : Groups[];
}