import { Groups } from './groups.model';
import { AfterInsert, AfterLoad, BeforeInsert, Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToMany, ManyToOne, OneToMany, OneToOne, Point, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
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

    @Column({default : 10})
    count : number;

    @Column({default : false})
    verified : boolean;

    @CreateDateColumn()
    createdAt : Date;
    
    @UpdateDateColumn()
    updatedAt : Date;
    
    @DeleteDateColumn()
    deletedAt : Date;
    
    @OneToOne(() => Address, (address) => address.user, {cascade : true, eager : true})
    @JoinColumn()
    address : Address;

    @OneToMany(() => Posts, (posts) => posts.user, {cascade : true})
    posts : Posts[];

    @ManyToMany(() => Groups, (groups) => groups.members)
    groups : Groups[];

    @AfterLoad()
    afterLoad(){
        console.log("data has been loaded")
    }
    
    @AfterInsert()
    afterInsert() {
        console.log("data has been inserted")
    }

    @BeforeInsert()
    beforeInsert() {
        // console.log("data.name", this.firstName.concat(" ", this.lastName))
    }
}