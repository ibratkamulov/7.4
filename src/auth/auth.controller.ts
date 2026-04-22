import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterAuthDto } from './dto/register-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import { ApiResponse } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}


  @ApiResponse({status: '2XX', description: "Royhatdan otdingiz"})
  @ApiResponse({status: '4XX', description: 'Xato!!! royhatdan otilmadi'})
  @Post("register")
  register(@Body() registerAuthDto:RegisterAuthDto) {
    return this.authService.register(registerAuthDto);
  }


  @ApiResponse({status: '2XX', description: "Tizimga kirildi"})
  @ApiResponse({status: '4XX', description: 'Xato!!! kirilmadi.'})
  @Post("login")
  login(@Body() loginAuthDto: LoginAuthDto) {
    return this.authService.login(loginAuthDto);
  }


  @ApiResponse({status: '2XX', description: "Akkauntdan chiqdingiz"})
  @ApiResponse({status: '4XX', description: 'Xato!!! tizimdan chiqilmadi'})
  @Post('logout/:id')
  async logout(@Param('id') userId: string) {
    return this.authService.logout(userId);
  }


  @ApiResponse({status: '2XX', description: "Akkaunt ochirildi"})
  @ApiResponse({status: '4XX', description: 'Xato!!! akkaunt ochirishda xatolik'})
  @Delete('delete/:id')
  async deleteAkkaunt(@Param('id') userId: string) {
    return this.authService.deleteAkkount(userId);
  }


  @ApiResponse({status: '2XX', description: "Barcha foydalanuvchilar"})
  @ApiResponse({status: '4XX', description: 'Xato!!! foydalanuvchilar topilmadi'})
  @Get('getAllUsers')
  async findAllUsers() {
    return this.authService.findAllUsers();
  }
}