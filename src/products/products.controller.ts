import { Controller,Get,Param,Post,Body,Delete,Put, ParseIntPipe, HttpCode, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './schemas/product.schema';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { AuthGuard } from '@nestjs/passport';

@Controller('products')   //this line give products in common to routes 
export class ProductsController {
 constructor(private readonly productService:ProductsService){}
//  method
// @UseGuards(JwtAuthGuard)
// @Get("all")
// getAll(){
//     return  this.productService.findAll()
// }

@Get('all')
@UseGuards(JwtAuthGuard)
async getAll() {
  try {
    const products = await this.productService.findAll();
    return products;
  } catch (error) {
    console.error('getAll error:', error);
    throw error; // will be handled by your global exception filter
  }
}


// @Get("one/:id")
// getOne(@Param("id") id:string){
//     return  this.productService.findOne(Number(id))
// }
@Get("")
getOne(@Param("id") id: string) {
  return this.productService.findOne(id); // keep as string
}


// @Post("create")
// createOne(@Body() Body:{name:string,price:number}){
//     return this.productService.create(Body)
// }
@Post('create')
createOne(@Body() body) {
  return this.productService.create(body);
}

// @Put("update/:id")
// update(@Param("id", ParseIntPipe) id: number,
// @Body() Body
// ){
//     return this.productService.update(id,Body)
// }
// }

@Put('update/:id')
update(
  @Param('id') id: string,
  @Body() body: Product,
) {
  return this.productService.update(id, body);
}

}


// import { Controller, Get, Req, UseGuards } from '@nestjs/common';
// import { JwtAuthGuard } from '../auth/jwt-auth.guard';

// @Controller('users')
// export class UsersController {

//   @UseGuards(JwtAuthGuard)
//   @Get('profile')
//   getProfile(@Req() req) {
//     return {
//       message: 'Protected route',
//       user: req.user,
//     };
//   }
// }
