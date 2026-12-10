import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsPositive } from "class-validator";

export class UpdateDetallesFacturaDto {
  @ApiProperty({ description: "Nueva cantidad del producto en el detalle", example: 3 })
  @IsInt()
  @IsPositive()
  cantidad: number;
}
