import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { AuthGuard } from '../auth/auth.guard';

@Controller('usuarios')
@UseGuards(AuthGuard)
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post()
  async create(@Body() createUsuarioDto: CreateUsuarioDto) {
    return await this.usuariosService.create(createUsuarioDto);
  }

  @Get()
  async findActives() {
    return await this.usuariosService.findActives();
  }

  @Get(':id')
  async find(@Param('id', ParseIntPipe) id: number) {
    return await this.usuariosService.findDisponibleById(id);
  }

  @Patch(':id')
  async updateDisponibleById(@Param('id', ParseIntPipe) id: number, @Body() updateUsuarioDto: UpdateUsuarioDto) {
    return await this.usuariosService.updateDisponibleById(id, updateUsuarioDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return await this.usuariosService.removeById(id);
  }

  @Patch(":id/restore")
  async restoreById(@Param('id', ParseIntPipe) id: number) {
    return await this.usuariosService.restoreById(id)
  }
}
