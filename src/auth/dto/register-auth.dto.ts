import { ApiProperty } from "@nestjs/swagger";
import { IsString, Length, IsEmail } from "class-validator";

export class RegisterAuthDto {

    @ApiProperty()
    @IsString()
    @Length(5, 50)
    username: string; 
    
    @ApiProperty()
    @IsEmail()
    @Length(2, 30)
    email: string;

    @ApiProperty()
    @IsString()
    @Length(3, 20)
    password: string;
}