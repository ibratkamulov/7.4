import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsEmail, Length } from "class-validator";

export class LoginAuthDto {

    @ApiProperty()
    @IsEmail()
    @Length(10, 30)
    email: string;


    @ApiProperty()
    @IsString()
    @Length(3, 20)
    password: string;
}
