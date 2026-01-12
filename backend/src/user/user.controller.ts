import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

    @Post('add')
    async  createUser(@Body() createUserDto: CreateUserDto){
       return this.userService.createUser(createUserDto);
    }
    @Get(':id')
    async getUserById(@Param('id') id:string){
        const user=  await this.userService.getUsersById(id);
        if(!user) throw new HttpException('user not found', 404);
        return user;
    }
    @Patch(':id')
    async updateUserById(@Param('id') id:string, @Body() UpdateUserDto: UpdateUserDto){
          return await this.userService.updateUserById(id, UpdateUserDto);
    }
    @Delete(':id')
    async deleteUserById(@Param('id') id:string){
        return  await this.userService.deleteUserById(id);
    }
  }