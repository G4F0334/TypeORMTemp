import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { SingInDto } from './dto/sing-in.dto';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private jwtService: JwtService,
  ) { }

  async signIn(singInDto: SingInDto) {
    const find = await this.userRepository.findOne({ where: { login: singInDto.login } });

    if (!find) {
      throw new HttpException('Пользователь не найден', HttpStatus.NOT_FOUND);
    }

    const isMatch = await bcrypt.compare(singInDto.password, find.password);

    if (!isMatch) {
      throw new HttpException('Неверный пароль', HttpStatus.UNAUTHORIZED);
    }

    const payload: AuthUser = { id: find.id }
    const token = await this.jwtService.signAsync(payload);

    throw new HttpException({token}, HttpStatus.OK);
  }

  async signUp(createUserDto: CreateUserDto) {
    const find = await this.userRepository.findOne({ where: { login: createUserDto.login } });
    if (find) {
      throw new HttpException('Пользователь с таким логином уже существует', HttpStatus.CONFLICT);
    }
    const salt = await bcrypt.genSalt();
    const hash = await bcrypt.hash(createUserDto.password, salt);

    const user = new User({ ...createUserDto, password: hash });
    await this.userRepository.save(user);
    throw new HttpException('Пользователь зарегистрирован', HttpStatus.OK);
  }
}
