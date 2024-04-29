import { User } from './models/user.model';
import { AppController } from './app.controller';
import { Module } from "@nestjs/common";
import { AppService } from 'app.service';
import { TypeOrmModule } from "@nestjs/typeorm";
import * as dotenv from "dotenv";
import { UserModule } from 'app/user/user.module';
import { AddressModule } from 'app/address/address.module';
import { PostModule } from 'app/posts/posts.module';
import { GroupModule } from 'app/groups/groups.module';
dotenv.config();

@Module({
    imports: [UserModule, AddressModule, PostModule, GroupModule,
        TypeOrmModule.forRoot({
            type: 'mysql',
            host: process.env.DB_HOST,
            port: +process.env.DB_PORT,
            username: process.env.DB_USERNAME,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_DATABASE,
            entities: [User],
            autoLoadEntities: true,
            //logging: "all", print query and other information in console
            synchronize: false, //do not use it in production, use migrations instead
            cache: true,
            migrations: ["build/migrations/*.js"],
            //migrationsRun : true, // if you want to run migration when server starts
            subscribers: ["build/database/subscribers.js"]
        }),
    ],
    controllers: [AppController],
    providers: [AppService],
})

export class AppModule { }