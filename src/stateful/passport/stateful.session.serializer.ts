import { UsersService } from '../../users/users.service';
import { Injectable } from '@nestjs/common';
import { PassportSerializer } from '@nestjs/passport';
import { User } from '../../users/schemas/user.schema';

@Injectable()
export class SessionSerializer extends PassportSerializer {
  constructor(private readonly usersService: UsersService) {
    super();
  }

  serializeUser(user: User, done: (err: any, id?: any) => void): void {
    done(null, user.email);
  }

  async deserializeUser(
    username: string,
    done: (err: any, user?: any) => void,
  ): Promise<void> {
    const user = await this.usersService.findByEmail(username);

    if (!user) {
      done(
        new Error(
          `Could not deserialize user: user with ${username} could not be found`,
        ),
        null,
      );
      return;
    }

    done(null, user);
  }
}
