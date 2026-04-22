import { Module, ValidationPipe } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { AuthModule } from './auth/auth.module';
import { Users } from './auth/models/auth.model';
import { APP_PIPE, APP_FILTER } from '@nestjs/core'
import { ProductModule } from './product/product.module';
import { AllExceptionFilter } from './filter/all_exception_filter';
import { MyLogger } from './logging/custom_logger';
import { UploadController } from './upload/upload.controller';
import { UploadModule } from './upload/upload.module';


@Module({
  imports: [SequelizeModule.forRoot({
    dialect: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'azadfx1225',
    database: 'postgres',
    models: [Users],
    autoLoadModels: true,
    synchronize: true,
    logging: false
  }), AuthModule, ProductModule, UploadModule],
  controllers: [UploadController],
  providers: [
    {
      provide: APP_PIPE,
      useClass: ValidationPipe
    },
    {
      provide: APP_FILTER,
      useClass: AllExceptionFilter
    },
    MyLogger
  ],
})
export class AppModule { }
