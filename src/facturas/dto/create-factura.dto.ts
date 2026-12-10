import { ApiProperty } from "@nestjs/swagger";
import { IsDateString, IsNotEmpty, IsString } from "class-validator";

export class CreateFacturaDto {
  @ApiProperty({ description: "Nombre de fantasía para la factura", example: "Empresa S.A." })
  @IsString()
  @IsNotEmpty()
  nombreFantasia: string;

  @ApiProperty({
    description: "Fecha de fundación en formato ISO (no puede ser futura)",
    example: "2010-01-15",
    format: "date",
  })
  @IsDateString( {strict: true} )
  fechaFundacion: string;
}
