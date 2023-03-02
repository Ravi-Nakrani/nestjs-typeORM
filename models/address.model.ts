import { User } from 'models/user.model';
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Address {

    @PrimaryGeneratedColumn()
    id : number;

    @Column()
    address : string;

    @Column()
    city : string;

    @Column()
    state : string;

    @Column()
    country : string;

    @OneToOne(() => User, (user) => user.address)
    user : User;

}