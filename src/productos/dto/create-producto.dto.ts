import { IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from "class-validator";

export class CreateProductoDto {
   @IsString()
   @IsNotEmpty()
   nombre: string;

   @IsNumber({maxDecimalPlaces: 2})
   @IsPositive()
   precioUnitario: number;

   @IsString()
   @IsOptional()
   descripcion?: string
}
