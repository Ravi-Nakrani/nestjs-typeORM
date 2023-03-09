import * as dotenv from "dotenv";
dotenv.config();
import { Address } from "models/address.model";
import { Groups } from "models/groups.model";
import { Posts } from "models/posts.model";
import { User } from "models/user.model";
import { DataSource } from "typeorm";
import {join} from "path";

const migrationPath = join(__dirname, "../migrations/*.js")

export default new DataSource({
    type: 'mysql',
    host: process.env.DB_HOST,
    port: +process.env.DB_PORT,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [User, Address, Posts, Groups],
    migrations : [migrationPath],
    
})