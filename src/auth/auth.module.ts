import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    // Register Passport module
    PassportModule.register({ defaultStrategy: 'jwt' }),

    // Register JWT module
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'secret', // your JWT secret
      signOptions: { expiresIn: '1d' },           // token expires in 1 day
    }),
  ],
  providers: [
    JwtStrategy, // Your JWT validation strategy
  ],
  exports: [
    JwtModule,    // Export so other modules can sign tokens
    PassportModule, // Export Passport so guards can use it
  ],
})
export class AuthModule {}

