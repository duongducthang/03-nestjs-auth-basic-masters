import { IsNotEmpty } from 'class-validator';

//data transfer object //class = {}
export class CreateCompanyDto {
  @IsNotEmpty({ message: 'Name ko được để trống' })
  name: string;

  @IsNotEmpty({ message: 'Address ko được để trống' })
  address: string;

  @IsNotEmpty({ message: 'Description ko được để trống' })
  description: string;

  @IsNotEmpty({ message: 'Logo ko được để trống' })
  logo: string;
}
