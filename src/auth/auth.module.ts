import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsuariosDataModule } from '../usuarios/usuarios-data.module';
import { JwtModule } from '@nestjs/jwt'
import 'dotenv/config'
import { AuthGuard } from './auth.guard';

@Module({
  imports: [UsuariosDataModule, JwtModule.register({
    secret: process.env.JWT_SECRET,
    signOptions: {
      algorithm: "HS256",
      expiresIn: "1h"
    },
    verifyOptions: {
      algorithms: ["HS256"]
    }
  })
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthGuard],
  exports: [AuthGuard, JwtModule, UsuariosDataModule]
})
export class AuthModule {}
