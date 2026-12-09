import { IsDateString, IsNotEmpty, IsString } from "class-validator";

export class CreateFacturaDto {
  @IsString()
  @IsNotEmpty()
  nombreFantasia: string;

  @IsDateString( {strict: true} )
  fechaFundacion: string;
}
