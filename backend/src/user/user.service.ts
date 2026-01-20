import { HttpException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';


@Injectable()
export class UserService {
constructor(private prisma: PrismaService) {}

async getAll() {
    return this.prisma.user.findMany();
  }



  async createUser(data: CreateUserDto) {
    return this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
      }
    });
    
  }
  async getUsersById(id: string) {
   return await  this.prisma.user.findUnique({
      where: { 
        id
      },
    });
 
 
  }
  async deleteUserById(id:string ){
      const findUser = await this.getUsersById(id);
      if(!findUser) throw new HttpException('User not found',404);
      return this.prisma.user.delete({where :{id}});
    }

  async updateUserById(id: string, data: UpdateUserDto) {
    const findUser = await this.getUsersById(id);
    console.log("ID reçu :", id);
    console.log("Données reçues :", data);

    if (!findUser) {
      throw new HttpException('User not found', 404);
      
    }

    if (data.email) {
      const duplicateUser = await this.prisma.user.findFirst({
        where: {
           email: data.email,
           NOT: { id: id }, // 🔥 ignore current user

          },
      });
      if (duplicateUser) {
        throw new HttpException('email already taken', 400);
      }
    }
      console.log("Mise à jour avec :", data);

      try {
  return await this.prisma.user.update({
    where: { id },
    data,
  });
} catch (err) {
  console.error("Prisma Update Error:", err);
  throw new HttpException('Internal Server Error', 500);
}

  }

}
