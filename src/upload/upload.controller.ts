import { Controller, UploadedFile, UseInterceptors, Post } from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('upload')
export class UploadController {
    @Post('single')
    @UseInterceptors(FileInterceptor('file'))
    uploadSingle(@UploadedFile() file: Express.Multer.File) {
       storage: diskStorage({
        destination: './uploads',
        filename: (req, file, callback) =>{
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
            callback(null, file.fieldname) + '-' + uniqueSuffix + extname(file.originalname);
        },
       })
        return {
            filename: file.originalname,
            path: file.path,
            size: file.size,
        };
    }


    @Post('multiple')
    @UseInterceptors(FilesInterceptor('file', 10))
    uploadMultiple(@UploadedFile() files: Express.Multer.File[]){
        console.log(files);
        return files.map(file =>({
            filename: file.originalname,
            path: file.path,
            size: file.size,
        }));
    }
}
