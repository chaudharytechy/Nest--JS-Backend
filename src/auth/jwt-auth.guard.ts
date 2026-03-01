import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  handleRequest(err, user, info) {
    console.log('Guard handleRequest called:', { err, user, info });
    if (err || !user) {
      console.log('Unauthorized! Token missing or invalid.');
      throw new UnauthorizedException('Invalid or missing token');
    }
    return user;
  }
}
