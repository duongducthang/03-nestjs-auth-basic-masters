/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { JobsService } from './jobs.service';
import { CreateJobDto } from './dto/create-Job.dto';
import { UpdateJobDto } from './dto/update-Job.dto';
import { ResponseMessage, User, Public } from '@/decorator/customize';
import { IUser } from '@/users/users.interface';

@Controller('jobs')
export class JobsController {
  constructor(private readonly JobService: JobsService) {}

  @Post()
  @ResponseMessage('Create a new job')
  create(@Body() createJobDto: CreateJobDto, @User() user: IUser) {
    return this.JobService.create(createJobDto, user);
  }

  @Get()
  @Public()
  @ResponseMessage('Fetch job with paginate')
  findAll(
    @Query('current') currentPage: string,
    @Query('pageSize') limit: string,
    @Query() qs: string,
  ) {
    return this.JobService.findAll(+currentPage, +limit, qs);
  }

  @Get(':id')
  @Public()
  @ResponseMessage('Fetch a job by id')
  findOne(@Param('id') id: string) {
    return this.JobService.findOne(id);
  }

  @Patch(':id')
  @ResponseMessage('Update a job')
  update(
    @Param('id') id: string,
    @Body() updateJobDto: UpdateJobDto,
    @User() user: IUser,
  ) {
    return this.JobService.update(id, updateJobDto, user);
  }

  @Delete(':id')
  @ResponseMessage('Delete a job')
  remove(
    @Param('id') id: string,
    @User() user: IUser, //req.user
  ) {
    return this.JobService.remove(id, user);
  }
}
