/* eslint-disable prettier/prettier */
import { Controller, Post, UseGuards, Req, Body, Res, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public, ResponseMessage, User } from 'src/decorator/customize';
import { LocalAuthGuard } from './local-auth.guard';
import { RegisterUserDto } from '@/users/dto/create-user.dto';
import { Response, Request } from 'express';
import { IUser } from '@/users/users.interface';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @UseGuards(LocalAuthGuard)
  @Post('/login')
  @ResponseMessage("User Login")
  handleLogin(
    @Req() req,
    @Res({ passthrough: true }) response: Response) {
    return this.authService.login(req.user, response);
  }

  @Public()
  @ResponseMessage("Register a new user")
  @Post('/register')
  handleRegister(@Body() registerUserDto: RegisterUserDto) {
    return this.authService.register(registerUserDto);
  }


  @Get('/account')
  @ResponseMessage("Get user information")
  handleGetAccount(@User() user: IUser) { //req.user
    return { user };
  }

  @Public()
  @Get('/refresh')
  @ResponseMessage("Get User by refresh token")
  handleRefreshToken(@Req() request: Request,  @Res({ passthrough: true }) response: Response) { 
    const refreshToken = request.cookies["refresh_token"];
   
    return this.authService.processNewToken(refreshToken, response);
  }

  @Post('/logout')
  @ResponseMessage("Logout User")
  handleLogout(
    @Res({ passthrough: true }) response: Response,
    @User() user: IUser
  ) {
     return this.authService.logout(response, user);
  }

}

