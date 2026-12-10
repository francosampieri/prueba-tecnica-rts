import { ApiProperty } from "@nestjs/swagger"
import { EstadoCivil, Sexo } from "../../generated/prisma/enums"
import { IsByteLength, IsDateString, IsEnum, IsNotEmpty, IsNumberString, IsString, Length, MinLength } from "class-validator"

export class CreateUsuarioDto {
    @ApiProperty({
        description: "Fecha de nacimiento en formato ISO (no puede ser futura)",
        example: "1990-05-10",
        format: "date",
    })
    @IsDateString( {strict: true})
    fechaNacimiento: string

    @ApiProperty({
        description: "Documento Nacional de Identidad (solo números)",
        example: "12345678",
        minLength: 7,
        maxLength: 8,
    })
    @IsNumberString({no_symbols: true})
    @Length(7, 8)
    dni: string

    @ApiProperty({
        description: "Nombre y apellido del usuario",
        example: "Juan Perez",
    })
    @IsString()
    @IsNotEmpty()
    nombreCompleto: string

    @ApiProperty({
        description: "Sexo del usuario",
        enum: Sexo,
        example: Sexo.MASCULINO,
    })
    @IsEnum(Sexo)
    sexo: Sexo

    @ApiProperty({
        description: "Estado civil del usuario",
        enum: EstadoCivil,
        example: EstadoCivil.SOLTERO,
    })
    @IsEnum(EstadoCivil)
    estadoCivil: EstadoCivil

    @ApiProperty({
        description: "Contraseña en string (se almacena hasheada)",
        example: "contrasena123",
        minLength: 8,
        maxLength: 72,
    })
    @IsString()
    @MinLength(8)
    @IsByteLength(1, 72)
    password: string
}
