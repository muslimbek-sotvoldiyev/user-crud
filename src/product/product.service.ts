import { Injectable, Inject } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './product.model';
import { InjectModel } from '@nestjs/sequelize';
import { Category } from 'src/category/category.model';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product)
    private readonly productModel: typeof Product,
  ) {}

  async create(data: CreateProductDto) {
    return await this.productModel.create(data as any);
  }

  async findAll() {
    return await this.productModel.findAll({ include: [Category] });
  }

  async findOne(id: number) {
    return await this.productModel.findByPk(id);
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.productModel.findByPk(id);
    if (product) {
      return await product.update(updateProductDto);
    }
    return null;
  }

  async remove(id: number) {
    const product = await this.productModel.findByPk(id);
    if (product) {
      return await product.destroy();
    }
    return null;
  }
}
