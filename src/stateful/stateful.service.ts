import { UsersService } from '@/users/users.service';
import { Injectable, NotAcceptableException } from '@nestjs/common';
import { User } from '@/users/schemas/user.schema';

@Injectable()
export class StatefulService {
  constructor(private readonly usersService: UsersService) {}

  async validateUserStateful(username: string, password: string) {
    const user: User | null = await this.usersService.findByEmail(username);

    if (!user) {
      throw new NotAcceptableException(
        `could not find the user with username = ${username}`,
      );
    }

    const passwordValid: boolean = this.usersService.isValidPassword(
      password,
      user.password,
    );

    if (!passwordValid) {
      throw new NotAcceptableException('wrong password');
    }

    return {
      _id: user._id,
      email: user.email,
      name: user.name,
    };
  }
}
