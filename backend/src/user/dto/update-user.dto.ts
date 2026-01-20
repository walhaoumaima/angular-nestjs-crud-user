import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

export class UpdateUserDto {

  name?: string;

  email?: string;
}
