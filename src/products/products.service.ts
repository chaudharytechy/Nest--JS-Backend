import { BadRequestException, Body, ConflictException, HttpException, HttpStatus, Injectable, InternalServerErrorException, NotFoundException, Param } from '@nestjs/common';

import { Product, ProductDocument } from './schemas/product.schema';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name)
    private productmodel: Model<ProductDocument>
  ) { }
  private products = [
    { id: 1, name: 'Laptop', price: 50000 },
    { id: 2, name: 'Phone', price: 20000 },
  ]

  async findAll() {
    // return this.products
    try {
      const data= await  this.productmodel.find();
      return {
        message: "All products retrieved successfully!",
        data: data,
      }
    } catch (error) {
      console.log(error)
      if(error instanceof HttpException){
        throw error; // rethrow known errors
      }
      throw new InternalServerErrorException(error.message)
    }
  }

async findOne(id: string) {
  try {
    const data = await this.productmodel.findOne({ _id: id }).exec();

    if (!data) {
      throw new NotFoundException("Product not found!"); // 404
    }

    return {
      message: "Found!",
      data: data,
    };
  } catch (error) {
    if (error instanceof HttpException) {
      throw error; // rethrow known errors
    }
    throw new InternalServerErrorException(error.message || "Internal Server Error"); // 500
  }
}

  // create(product:Product) {
  //   // const newProduct = {
  //   //   id: Date.now(),
  //   //   ...product,
  //   // };

  //   // this.products.push(newProduct);
  //   // return this.products

  //   // const data=new this.ProductDocument(product)
  //   const data=new this.ProductSchema(product)
  // };
  async create(product: Product) {
 try {
      const { name, price } = product;

      if (!name || !price) {
        throw new BadRequestException("Please complete all fields");
      }

      const existing = await this.productmodel.findOne({ name }).exec();
      if (existing) {
        throw new ConflictException("Product already exists");
      }

      const data = new this.productmodel(product); 
      await data.save();

      return {
        message: "Data created successfully!",
        product: data,
      };

    } catch (error) {
      // Pass the actual error to the client
      if (error instanceof HttpException) {
        throw error; // NestJS will send the proper status and message
      }
      // Any unexpected error → 500
      // throw new InternalServerErrorException(error.message || "Internal Server Error");
      throw new InternalServerErrorException(error.message)
    }
  

  }

async update(id: string, body: Product) {
  try {
     if (!isValidObjectId(id)) {
    throw new BadRequestException('Invalid product ID');
  }

  if (!body || Object.keys(body).length === 0) {
    throw new BadRequestException('At least one field is required');
  }

  const updated = await this.productmodel.findByIdAndUpdate(
    id,
    { $set: body },
    { new: true },
  ).exec();
 
  if (!updated) {
    throw new NotFoundException('Product not found');
  }

  return {
    message: 'Product updated successfully',
    data: updated,
  };
  } catch (error) {
    if(error instanceof HttpException){ 
      throw error; // rethrow known errors
    }
    throw new InternalServerErrorException(error.message || "Internal Server Error");
  }
 
}

}
