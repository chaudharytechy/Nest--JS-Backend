import { Body, Controller, Post, Res } from '@nestjs/common';
import type { Response } from 'express';

import { UsersService } from './users.service';
import { LoginDto } from './schemas/login.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Post('login')
  async login(
    @Body() body: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.usersService.userLogin(body);

    // store JWT in http-only cookie
    // res.cookie('access_token', result.token, {
    //   httpOnly:false,
    //   secure:false,
    //   sameSite: 'lax',
    //   maxAge: 60 * 60 * 1000, // 1 hour
    // });

    // return { message: 'Login successful' };
    res.cookie('access_token', result.token, {
      httpOnly: true,
    });

    return { message: result.message };
  }
}
