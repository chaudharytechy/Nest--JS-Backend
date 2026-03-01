import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { MongooseModule } from '@nestjs/mongoose';
import { user, UserSchema } from './schemas/users.schema';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports:[
    MongooseModule.forFeature([{name:user.name,schema:UserSchema}]),
    JwtModule.register({
      secret:process.env.Secret_Key || "secret",
      signOptions:{expiresIn:'1h'}
    })
  ],
  controllers: [UsersController],
  providers: [UsersService]
})
export class UsersModule {} 
