import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { User } from 'src/users/user.entity';

@Module({
  imports:[TypeOrmModule.forFeature([User]),
  //JwtModule.register({
      //global: true,
      //secret: jwtConstants.secret,
      //signOptions: { expiresIn: '60s' },
    //}),
  ],
  providers: [AuthService],
  controllers: [AuthController]
})
export class AuthModule {}
