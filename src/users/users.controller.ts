import { Body, Controller, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { updatedUserDto } from './dto/update-user.dto';  // Importa el DTO para actualizar
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private UserService: UsersService) {}

    @Get()
    findAll() {
        return this.UserService.findAll();
    }

    @Get(':id')
    findById(@Param('id', ParseIntPipe) id: number) {
        return this.UserService.findAll_id(id);
    }

    @Post()
    create(@Body() user: CreateUserDto) {
        return this.UserService.create(user);
    }

    @Put(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() user: updatedUserDto,
    ) {
        return this.UserService.update(id, user);
    }
}
