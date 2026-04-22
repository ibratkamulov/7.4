import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { ApiResponse } from '@nestjs/swagger';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @ApiResponse({status: '2XX', description: "Yaratildi"})
  @ApiResponse({status: '4XX', description: 'Xato!!!'})
  @UseGuards(AuthGuard)
  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productService.create(createProductDto);
  }


  @ApiResponse({status: '2XX', description: "Barcha maxsulotlar"})
  @ApiResponse({status: '4XX', description: 'Xato!!! maxsulotlar topilmadi'})
  @UseGuards(AuthGuard)
  @Get("getallproduct")
  findAll() {
    return this.productService.findAll();
  }


  @ApiResponse({status: '2XX', description: "Bitta maxsulot olindi"})
  @ApiResponse({status: '4XX', description: 'Xato!!! maxsulot topilmadi'})
  @UseGuards(AuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productService.findOne(+id);
  }



  @ApiResponse({status: '2XX', description: "Yangilandi"})
  @ApiResponse({status: '4XX', description: 'Xato!!! maxsulot topilmadi'})
  @UseGuards(AuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productService.update(+id, updateProductDto);
  }



  @ApiResponse({status: '2XX', description: "Maxsulot ochirildi"})
  @ApiResponse({status: '4XX', description: 'Xato!!! maxsulot topilmadi'})
  @UseGuards(AuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productService.remove(+id);
  }
}
