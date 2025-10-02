import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';
import { RegisterAuthDto } from './RegisterAuthDto';
import { LoginAuthDto } from './loginAuthDto';
import { compare } from 'bcryptjs';
// import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private usersRepository: Repository<User>,
    // private jwtService: JwtService,  // COMENTADO temporalmente
  ) {}

  async register(user: RegisterAuthDto) {
    const { email, phone } = user;

    const emailExist = await this.usersRepository.findOneBy({ email });
    if (emailExist) {
      return new HttpException('El email ya esta registrado', HttpStatus.CONFLICT);
    }

    const phoneExist = await this.usersRepository.findOneBy({ phone });
    if (phoneExist) {
      return new HttpException('El teléfono ya existe', HttpStatus.CONFLICT);
    }

    const newUser = this.usersRepository.create(user);
    return this.usersRepository.save(newUser);
  }

  async login(loginData: LoginAuthDto) {
    const { email, password } = loginData;
    const userFound = await this.usersRepository.findOneBy({ email });

    if (!userFound) {
      return new HttpException('El email no existe', HttpStatus.NOT_FOUND);
    }

    const isPasswordValid = await compare(password, userFound.password);
    if (!isPasswordValid) {
      return new HttpException('La contraseña es incorrecta', HttpStatus.FORBIDDEN);
    }

    // Como no usamos JwtService, solo devolvemos el usuario
    return {
      user: userFound,
      // token: null, // si quieres, o elimina esta línea
    };
  }
}
