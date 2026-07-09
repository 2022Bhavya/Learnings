import { Controller, Delete, Get, Post, Put, Param, Body, ValidationPipe} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
    getAllUsers() {
        return this.usersService.getUsers();
    }

    @Get(':id')
    getUserById(@Param('id') id: string) {
        return this.usersService.getUserById(id);
    }

    @Post()
    createUser(@Body(ValidationPipe) userData : CreateUserDto) {
        return this.usersService.createUser(userData);
    }

    @Put(':id')
    updateUser(@Param('id') id: string, @Body(ValidationPipe) userData : UpdateUserDto) {
        return this.usersService.updateUser(id, userData);
    }

    @Delete(':id')
    deleteUser(@Param('id') id: string) {
        return this.usersService.deleteUser(id);
    }
}
