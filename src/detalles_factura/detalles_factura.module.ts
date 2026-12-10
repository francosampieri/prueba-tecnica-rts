import { Module } from '@nestjs/common';
import { DetallesFacturaService } from './detalles_factura.service';
import { DetallesFacturaController } from './detalles_factura.controller';
import { AuthModule } from '../auth/auth.module';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [AuthModule, PrismaModule],
  controllers: [DetallesFacturaController],
  providers: [DetallesFacturaService],
})
export class DetallesFacturaModule {}
