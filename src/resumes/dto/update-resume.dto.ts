/* eslint-disable prettier/prettier */
import { IsArray, IsNotEmpty, ValidateNested } from "class-validator";
import { Type } from "class-transformer";

class UpdateBy {
  @IsNotEmpty()
  _id: string;

  @IsNotEmpty()
  email: string;
}

class History {

  @IsNotEmpty()
  status: string;

  @IsNotEmpty()
  updatedAt: Date;

  @ValidateNested()
  @Type(() => UpdateBy)
  updateBy: UpdateBy;
}

export class UpdateResumeDto {

  @IsNotEmpty({ message: 'history ko dc để trống' })
  @IsArray({ message: 'history có định dạng là array' })
  @ValidateNested({ each: true })
  @Type(() => History)
  history: History[];

}