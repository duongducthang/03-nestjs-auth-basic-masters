/* eslint-disable prettier/prettier */
import { IsMongoId, IsNotEmpty } from 'class-validator';
import mongoose, { ObjectId } from 'mongoose';

export class CreateResumeDto {
  @IsNotEmpty({ message: 'email ko được để trống' })
  email: string;

  @IsNotEmpty({ message: 'userId ko được để trống' })
  userId: mongoose.Schema.Types.ObjectId;

  @IsNotEmpty({ message: 'url ko được để trống' })
  url: string;

  @IsNotEmpty({ message: 'status ko được để trống' })
  status: string;
    jobId: any | ObjectId;
    companyId: any | ObjectId;
}

export class CreateUsserCvDto{
  @IsNotEmpty({ message: 'url ko được để trống' })
  url: string;

  @IsNotEmpty({ message: 'companyId ko được để trống' })
  @IsMongoId({ message: 'companyId phải là mongo id' })
  companyId: string;

  @IsNotEmpty({ message: 'jobId ko được để trống' })
  @IsMongoId({ message: 'jobId phải là mongo id' })
  jobId: string;
}

  

 