import { Module } from '@nestjs/common';
import { DetallesFacturaService } from './detalles_factura.service';
import { DetallesFacturaController } from './detalles_factura.controller';

@Module({
  controllers: [DetallesFacturaController],
  providers: [DetallesFacturaService],
})
export class DetallesFacturaModule {}
