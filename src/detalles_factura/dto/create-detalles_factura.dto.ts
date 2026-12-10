import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsPositive } from "class-validator";

export class CreateDetallesFacturaDto {
  @ApiProperty({ description: "ID de la factura", example: 1 })
  @IsInt()
  @IsPositive()
  idFactura: number

  @ApiProperty({ description: "ID del producto", example: 1 })
  @IsInt()
  @IsPositive()
  idProducto: number;

  @ApiProperty({ description: "Cantidad del producto", example: 2 })
  @IsInt()
  @IsPositive()
  cantidad: number;
}
