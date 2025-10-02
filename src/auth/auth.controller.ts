import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { User } from 'src/users/user.entity';
import { RegisterAuthDto } from './RegisterAuthDto';
import { LoginAuthDto } from './loginAuthDto';

@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService){}

    @Post('register')
    register(@Body() User:RegisterAuthDto){
        return this.authService.register(User);
    }

    @Post('login')
    login(@Body() loginData: LoginAuthDto){
        return this.authService.login(loginData);
    }
}
