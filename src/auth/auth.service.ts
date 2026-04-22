import { BadRequestException, Injectable } from '@nestjs/common';
import { RegisterAuthDto } from './dto/register-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Users } from './models/auth.model';
import * as bcrypt from "bcryptjs"
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(Users) private usersModel: typeof Users,
    private jwtService: JwtService
) {}

  async register(RegisterAuthDto: RegisterAuthDto) {
      const { username, email, password } = RegisterAuthDto;
      if (!username || !email || !password) {
        throw new BadRequestException("Barcha maydonlar to‘ldirilishi kerak");
      }

      const existingUser = await this.usersModel.findOne({where: {email}})

      if (existingUser) {
          throw new BadRequestException("Bu email band")
      }

      const hashPassword = await bcrypt.hash(password, 8);

      const newUser = await this.usersModel.create({
          username,
          email,
          password: hashPassword,
      });
      return({ msg: "Ro‘yxatdan o‘tildi. Emailni tasdiqlang.",
       userId: newUser });
  }

  async login(LoginAuthDto: LoginAuthDto): Promise<{access_token: string}> {
    const { email, password } = LoginAuthDto;

    const user = await this.usersModel.findOne({ where: { email } });
    if (!user) {
      throw new BadRequestException("Email yoki parol noto‘g‘ri");
    }

    const isPassword = await bcrypt.compare(password, user.password);
    if (!isPassword) {
      throw new BadRequestException("Email yoki parol noto‘g‘ri");
    }

    const {id} = user.dataValues
    const payload = {id, email: user.dataValues.email}
    
    return {
      access_token: await this.jwtService.signAsync(payload)
    }
  }

  async logout(userId: string) {
    const user = await this.usersModel.findByPk(userId);
    if (!user) {
      throw new BadRequestException("Foydalanuvchi topilmadi");
    }
    return {
      msg: "Tizimdan chiqildi",
      userId: user.id,
    };
  }

  async deleteAkkount(userId: string) {
    const user = await this.usersModel.findByPk(userId);
    if (!user) {
      throw new BadRequestException("Foydalanuvchi topilmadi");
    }
    user.destroy()
    return {
      msg: "Akkaunt ochirildi",
      userId: user.id,
    };
  }

  async findAllUsers(){
    const users = await this.usersModel.findAll()
    return ({
      msg: "barcha userlar",
      data: users
    })
  }
  }