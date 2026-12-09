import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ProductosModule } from './productos/productos.module';
import { DetallesFacturaModule } from './detalles_factura/detalles_factura.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { AuthModule } from './auth/auth.module';
import { FacturasModule } from './facturas/facturas.module';


@Module({
  imports: [PrismaModule, ProductosModule, DetallesFacturaModule, UsuariosModule, AuthModule, FacturasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
