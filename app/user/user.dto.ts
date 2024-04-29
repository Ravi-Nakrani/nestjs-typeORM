import { IsEmail, IsString, Max, Min } from "class-validator";

export class UserDTO {

    @IsString()
    @Max(10)
    @Min(2)
    firstName : string;

    @IsString()
    @Max(10)
    @Min(2)
    lastName : string;

    @IsString()
    @IsEmail()
    email : string;

    @IsString()
    password : string;
}