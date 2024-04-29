import { User } from "models/user.model";
import { EntitySubscriberInterface, EventSubscriber, InsertEvent } from "typeorm";

@EventSubscriber()
export class UserSubscriber implements EntitySubscriberInterface<User> {
    listenTo(): string | Function {
        return User;
    }
    //this will execute for User only

    beforeInsert(event: InsertEvent<User>): void | Promise<any> {
        console.log("User subscriber")
    }
}

@EventSubscriber()
export class CommonSubscriber implements EntitySubscriberInterface {
    afterInsert(event: InsertEvent<any>): void | Promise<any> {
        //this will execute for all entities
        console.log("Common subscriber")
    }
}