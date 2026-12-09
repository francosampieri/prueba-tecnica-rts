import { Module } from '@nestjs/common';
import { UsuariosController } from './usuarios.controller';
import { UsuariosDataModule } from './usuarios-data.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [UsuariosDataModule, AuthModule],
  controllers: [UsuariosController],
  exports: [UsuariosDataModule]
})
export class UsuariosModule {}
