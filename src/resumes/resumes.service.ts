/* eslint-disable @typescript-eslint/adjacent-overload-signatures */
/* eslint-disable prettier/prettier */
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import aqp from 'api-query-params';

import { Resume, ResumeDocument } from './schemas/resume.schema';
import { CreateResumeDto } from './dto/create-resume.dto';
import { IUser } from '@/users/users.interface';

@Injectable()
export class ResumesService {
  constructor(
    @InjectModel(Resume.name)
    private resumeModel: Model<ResumeDocument>,
  ) {}

  // ================= CREATE =================
  async create(createResumeDto: CreateResumeDto, user: IUser) {

    const newCV = await this.resumeModel.create({
      url: createResumeDto.url,
      companyId: createResumeDto.companyId,
      jobId: createResumeDto.jobId,
      email: user.email,
      userId: user._id,
      status: 'PENDING',
      history: [
        {
          status: 'PENDING',
          updatedAt: new Date(),
          updatedBy: {
            _id: user._id,
            email: user.email,
          },
        },
      ],
    });

    return {
      _id: newCV._id,
      createdAt: newCV.createdAt,
    };
  }

  // ================= FIND ALL =================
  async findAll(currentPage: number, limit: number, qs: string) {

    const { filter, sort, population, projection } = aqp(qs);

    delete filter.current;
    delete filter.pageSize;

    const offset = (currentPage - 1) * limit;
    const defaultLimit = limit ? limit : 10;

    const totalItems = (await this.resumeModel.find(filter)).length;
    const totalPages = Math.ceil(totalItems / defaultLimit);

    const result = await this.resumeModel.find(filter)
      .skip(offset)
      .limit(defaultLimit)
      .sort(sort as any)
      .populate('companyId', 'name')
      .select(projection as any)
      .exec();

    return {
      meta: {
        current: currentPage,
        pageSize: limit,
        pages: totalPages,
        total: totalItems,
      },
      result,
    };
  }

  // ================= FIND ONE =================
  async findOne(id: string) {

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Not found resume');
    }

    const result = await this.resumeModel.find({ id: '69afa42d71efd768aef91b89' }).skip(0)
      .limit(10)
    //   .sort(sort as any)
    //   .populate('companyId', 'name')
    //   .select(projection as any)
      .exec();

      console.log(result)

      return result
  }

  // ================= FIND BY USER =================
  async findByUsers(user: IUser) {
    return await this.resumeModel.find({
      userId: user._id,
    });
  }

  // ================= UPDATE STATUS =================
  async update(id: string, status: string, user: IUser) {

    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Not found resume');
    }

    const updated = await this.resumeModel.updateOne(
      { _id: id },
      {
        status,
        updatedBy: {
            _id: user._id,
            email: user.email
        },
        $push: {
          history: {
            status: status,
            updatedAt: new Date(),
            updatedBy: {
              _id: user._id,
              email: user.email,
            },
          },
        },
      },
    );
    return updated;
  }

  // ================= DELETE =================
 async remove(id: string, user: IUser) {

  await this.resumeModel.updateOne(
    { _id: id },
    {
      deletedBy: {
        _id: user._id,
        email: user.email,
      },
    },
  );

  return this.resumeModel.updateOne(
    { _id: id },
    {
      isDeleted: true,
      deletedAt: new Date(),
    },
  );
}
}