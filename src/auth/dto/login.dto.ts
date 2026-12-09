import { IsByteLength, IsNumberString, IsString, Length, MinLength } from "class-validator"

export class LoginDto {

    @IsNumberString({no_symbols: true})
    @Length(7, 8)
    dni: string

    @IsString()
    @MinLength(8)
    @IsByteLength(1, 72)
    password: string
}