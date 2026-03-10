/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { BadRequestException, Injectable } from '@nestjs/common';
import mongoose from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { User as UserM, UserDocument } from './schemas/user.schema';
import { User } from 'src/decorator/customize';
import { genSaltSync, hashSync, compareSync } from 'bcryptjs';
import { CreateUserDto, RegisterUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { SoftDeleteModel } from 'soft-delete-plugin-mongoose';
import { IUser } from './users.interface';
import aqp from 'api-query-params';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(UserM.name)
    private userModel: SoftDeleteModel<UserDocument>,
  ) {}


  isValidPassword(password: string, hash: string): boolean {
    return compareSync(password, hash);
  }

  getHashPassword = (password: string) => {
    const salt = genSaltSync(10);
    return hashSync(password, salt);
  };


  async findByEmail(username: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email: username }).exec();
  }

  findOneByUsername(username: string) {
    return this.userModel.findOne({ email: username });
  }

  async findOne(id: string) {
    return await this.userModel.findById(id).select('-password');
  }

  async create(createUserDto: CreateUserDto, user: IUser) {
    const {
      name, email, password, age,
      gender, address, role, company
    } 
     =createUserDto;
   
    //add logic check mail
    const isExist = await this.userModel.findOne({ email });
    if (isExist) {
      throw new BadRequestException(
        `Email: ${email} đã tồn tại trên hệ thống. Vui lòng sử dụng email khác`,
      );
    }

    const hashPassword = this.getHashPassword(password);

    const newUser = await this.userModel.create({
      name, email, 
      password: hashPassword,
      age,
      gender, address, role, company,
      createdBy: {
        _id: user._id,
        email: user.email
      }
    });
    return newUser;
  }

  // ================= REGISTER =================

  async register(user: RegisterUserDto) {
    const { name, email, password, age, gender, address } = user;

    const isExist = await this.userModel.findOne({ email });
    if (isExist) {
      throw new BadRequestException(
        `Email: ${email} đã tồn tại trên hệ thống. Vui lòng sử dụng email khác`,
      );
    }
 
    const hashPassword = this.getHashPassword(password);

    const newRegister = await this.userModel.create({
      name,
      email,
      password: hashPassword,
      age,
      gender,
      address,
      role: 'USER',
    });
    return newRegister;
  }

  async findAll(curentPage: number, limit: number, qs: string) {
    const {filter, sort, population } = aqp(qs);
    delete filter.current;
    delete filter.pageSize;

    const offset = (+curentPage - 1) * (+limit);
    const defaultLimit = +limit ? +limit : 10;

    const totalItems = (await this.userModel.find(filter)).length;
    const totalPages = Math.ceil(totalItems / defaultLimit);

    const result = await this.userModel.find(filter)
      .select('-password')
      .skip(offset)
      .limit(defaultLimit)
      .sort(sort as any)
      .populate(population)
      .exec();

    return {
      statusCode: 200,
      message: 'Fetch users with paginate',
      data: {
        meta: {
          current: curentPage,
          pageSize: limit,
          pages: totalPages,
          total: totalItems,
        },
        result,
      },
    };
  }


  async update(updateUserDto: UpdateUserDto, user: IUser) {
    return await this.userModel.updateOne(
      { _id: updateUserDto._id },
      { ...updateUserDto },
    );
  }


  async remove(id: string, user: IUser) {
    if (!mongoose.Types.ObjectId.isValid(id)) 
      return `not found user`;
    await this.userModel.updateOne(
      { _id: id },
      {
        deletedBy: {
          _id: user._id,
          email: user.email
        }
      }
    )
    return this.userModel.softDelete({ _id: id });
  }

 async updateUserToken(refresh_token: string, _id: string) {
  return await this.userModel.updateOne(
    { _id },
    { refresh_token }
  );
}

  findUserByToken = async ( refresh_token: string)=> {
    return await this.userModel.findOne(
      { refresh_token }
    )
  }
}