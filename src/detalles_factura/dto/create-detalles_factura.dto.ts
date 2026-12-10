import { IsInt, IsPositive } from "class-validator";

export class CreateDetallesFacturaDto {
  @IsInt()
  @IsPositive()
  idFactura: number
  
  @IsInt()
  @IsPositive()
  idProducto: number;

  @IsInt()
  @IsPositive()
  cantidad: number;
}
