import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, Put } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

    @Get('')
    async getAll(){
        const user=  await this.userService.getAll();
        if(!user) throw new HttpException('user not found', 404);
        return user;
    }
    @Get('/:id')
    async getUsersById(@Param('id') id:string){
        return await this.userService.getUsersById(id);
    }

    @Post('add')
    createUser(@Body() dto: CreateUserDto) {
    console.log(dto);
    return this.userService.createUser(dto);
    }
 
    @Patch(':id')
    async updateUserById(@Param('id') id:string, @Body() UpdateUserDto: UpdateUserDto){
          return await this.userService.updateUserById(id, UpdateUserDto);
    }

     @Delete('/:id')
    async deleteUserById(@Param('id') id:string){
        return  await this.userService.deleteUserById(id);
    }
  
  }