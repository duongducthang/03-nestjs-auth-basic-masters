/* eslint-disable @typescript-eslint/no-unused-vars */
import { Type } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  IsNotEmptyObject,
  IsObject,
  ValidateNested,
} from 'class-validator';
import mongoose from 'mongoose';

//data transfer object //class = {}

class Company {
  @IsNotEmpty()
  _id: mongoose.Schema.Types.ObjectId;

  @IsNotEmpty()
  name: string;
}

export class CreateUserDto {
  @IsNotEmpty({ message: 'Name ko được để trống' })
  name: string;

  @IsEmail({}, { message: 'Email ko đúng định dạng' })
  @IsNotEmpty({ message: 'Email ko được để trống' })
  email: string;

  @IsNotEmpty({ message: 'Password ko được để trống' })
  password: string;

  @IsNotEmpty({ message: 'Age ko được để trống' })
  age: number;

  @IsNotEmpty({ message: 'Gender ko được để trống' })
  gender: string;

  @IsNotEmpty({ message: 'Address ko được để trống' })
  address: string;

  @IsNotEmpty({ message: 'Role ko được để trống' })
  role: string;

  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => Company)
  company: Company;
}
export class RegisterUserDto {
  @IsNotEmpty({ message: 'Name ko được để trống' })
  name: string;

  @IsEmail({}, { message: 'Email ko đúng định dạng' })
  @IsNotEmpty({ message: 'Email ko được để trống' })
  email: string;

  @IsNotEmpty({ message: 'Password ko được để trống' })
  password: string;

  @IsNotEmpty({ message: 'Age ko được để trống' })
  age: number;

  @IsNotEmpty({ message: 'Gender ko được để trống' })
  gender: string;

  @IsNotEmpty({ message: 'Address ko được để trống' })
  address: string;
}
