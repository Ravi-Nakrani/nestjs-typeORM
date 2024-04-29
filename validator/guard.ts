import { CanActivate, ExecutionContext, Inject, Injectable, SetMetadata } from "@nestjs/common";
import { UserService } from "app/user/user.service";
import { Observable } from "rxjs";

@Injectable()
export class VerifiedGuard implements CanActivate {
    constructor(@Inject(UserService) private userService){}
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const request = context.switchToHttp().getRequest();
        const userId = request.query.id;
        // console.log("userId", userId)
        return this.findUser(userId)
    }
    async findUser(userId) {
        const user = await this.userService.isVerified(userId);
        // console.log(">>>user", user)
        return user.verified;
    }
}