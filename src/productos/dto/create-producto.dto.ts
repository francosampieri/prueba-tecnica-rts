import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from "class-validator";

export class CreateProductoDto {
   @ApiProperty({
      description: "Nombre del producto",
      example: "Coca-Cola 1.5L",
   })
   @IsString()
   @IsNotEmpty()
   nombre: string;

   @ApiProperty({
      description: "Precio unitario del producto (máximo 2 decimales)",
      example: 1500.5,
   })
   @IsNumber({maxDecimalPlaces: 2})
   @IsPositive()
   precioUnitario: number;

   @ApiPropertyOptional({
      description: "Descripción opcional del producto",
      example: "Botella de 1.5 litros",
   })
   @IsString()
   @IsOptional()
   descripcion?: string
}
