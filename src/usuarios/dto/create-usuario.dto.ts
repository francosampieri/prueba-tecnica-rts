import { EstadoCivil, Sexo } from "../../generated/prisma/enums"
import { IsByteLength, IsDateString, IsEnum, IsNotEmpty, IsNumberString, IsString, Length, MinLength } from "class-validator"

export class CreateUsuarioDto {
    @IsDateString( {strict: true})
    fechaNacimiento: string

    @IsNumberString({no_symbols: true})
    @Length(7, 8)
    dni: string

    @IsString()
    @IsNotEmpty()
    nombreCompleto: string

    @IsEnum(Sexo)
    sexo: Sexo

    @IsEnum(EstadoCivil)
    estadoCivil: EstadoCivil

    @IsString()
    @MinLength(8)
    @IsByteLength(1, 72)
    password: string
}
