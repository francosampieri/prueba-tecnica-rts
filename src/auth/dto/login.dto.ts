import { ApiProperty } from "@nestjs/swagger"
import { IsByteLength, IsNumberString, IsString, Length, MinLength } from "class-validator"

export class LoginDto {

    @ApiProperty({
        description: "DNI del usuario (solo números)",
        example: "12345678",
        minLength: 7,
        maxLength: 8,
    })
    @IsNumberString({no_symbols: true})
    @Length(7, 8)
    dni: string

    @ApiProperty({
        description: "Contraseña del usuario",
        example: "contrasena123",
        minLength: 8,
        maxLength: 72,
    })
    @IsString()
    @MinLength(8)
    @IsByteLength(1, 72)
    password: string
}
