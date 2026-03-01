
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { user, userDocument } from './schemas/users.schema';
import { BadRequestException, ConflictException, HttpException, Injectable, InternalServerErrorException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './schemas/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(user.name)
        private userModel: Model<userDocument>,
        private jwtService: JwtService

    ) { }

    async userLogin(data: LoginDto) {
        try {
            const { email, password } = data;
            if (!email || !password || password.length < 6) {
                throw new BadRequestException("Check input")
            }
            const checkUser = await this.userModel.findOne({ email: email });

            if (checkUser) {
                // throw new ConflictException("already have")
                const isMatch = await bcrypt.compare(password, checkUser.password);
                if (!isMatch) {
                    throw new BadRequestException("Invalid credentials")
                }
                const payload = { sub: checkUser._id, email: checkUser.email }
                const token = this.jwtService.sign(payload)


                return {
                    message: 'Login successful',
                    token,
                }
            }
            const hashPassword = await bcrypt.hash(password, 10)

            const user = await this.userModel.create({
                email: email,
                password: hashPassword
            })

            // return raw data → interceptor wraps it
            return {
                message: "User created successfully",
                userId: user._id,
                email: user.email
            };

        } catch (error) {
            if (error instanceof HttpException) {
                throw error; // global error filter will handle
            }
            throw new InternalServerErrorException(error.message)
        }
    }




}
