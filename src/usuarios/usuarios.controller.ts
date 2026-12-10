import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { AuthGuard } from '../auth/auth.guard';

@ApiTags('Usuarios')
@ApiBearerAuth()
@ApiResponse({ status: 401, description: 'No autorizado (token ausente, inválido o usuario no disponible)' })
@Controller('usuarios')
@UseGuards(AuthGuard)
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un usuario' })
  @ApiResponse({ status: 201, description: 'Usuario creado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos o fecha de nacimiento futura' })
  @ApiResponse({ status: 409, description: 'Ya existe un usuario con ese DNI' })
  async create(@Body() createUsuarioDto: CreateUsuarioDto) {
    return await this.usuariosService.create(createUsuarioDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar usuarios activos' })
  @ApiResponse({ status: 200, description: 'Lista de usuarios activos' })
  async findActives() {
    return await this.usuariosService.findActives();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un usuario activo por ID' })
  @ApiParam({ name: 'id', description: 'ID del usuario', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Usuario encontrado' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  async find(@Param('id', ParseIntPipe) id: number) {
    return await this.usuariosService.findDisponibleById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un usuario activo' })
  @ApiParam({ name: 'id', description: 'ID del usuario', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Usuario actualizado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos o fecha de nacimiento futura' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @ApiResponse({ status: 409, description: 'Ya existe un usuario con ese DNI' })
  async updateDisponibleById(@Param('id', ParseIntPipe) id: number, @Body() updateUsuarioDto: UpdateUsuarioDto) {
    return await this.usuariosService.updateDisponibleById(id, updateUsuarioDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Desactivar un usuario (soft delete)' })
  @ApiParam({ name: 'id', description: 'ID del usuario', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Usuario desactivado' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    return await this.usuariosService.removeById(id);
  }

  @Patch(':id/restore')
  @ApiOperation({ summary: 'Restaurar un usuario desactivado' })
  @ApiParam({ name: 'id', description: 'ID del usuario', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Usuario restaurado' })
  @ApiResponse({ status: 404, description: 'Usuario desactivado no encontrado' })
  async restoreById(@Param('id', ParseIntPipe) id: number) {
    return await this.usuariosService.restoreById(id)
  }
}
