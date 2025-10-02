import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm'; // Correcto
import { User } from './user.entity';
import { Repository } from 'typeorm'
import { CreateUserDto } from './dto/create-user.dto';
import { updatedUserDto } from './dto/update-user.dto';


@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(User) private usersRepository:Repository<User>
    ){}

    create(User:CreateUserDto){
        const nweUser=this.usersRepository.create(User);
        return this.usersRepository.save(nweUser);
    }

    findAll() {
        console.log('Se llamó al método findAll()');
        return this.usersRepository.find();
}

    findAll_id(id: number){
        return this.usersRepository.findOneBy({id});
    }

    async update(id:number, user:updatedUserDto){
        const userFound=await this.usersRepository.findOneBy({id:id});

        if(!userFound){
            return new HttpException('Usuario no existe', HttpStatus.NOT_FOUND);
        }

        const updatedUser= Object.assign(userFound, user);
        return this.usersRepository.save(updatedUser);
    }

}