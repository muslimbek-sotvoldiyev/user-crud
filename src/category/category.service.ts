import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Category } from './category.model';
import { Product } from 'src/product/product.model';

@Injectable()
export class CategoryService {
  constructor(@InjectModel(Category) private categoryModel: typeof Category) {}
  create(createCategoryDto: CreateCategoryDto) {
    return this.categoryModel.create(createCategoryDto as any);
  }

  findAll() {
    return this.categoryModel.findAll({include:[Product]});
  }

  findOne(id: number) {
    return this.categoryModel.findByPk(id);
  }

  update(id: number, updateCategoryDto: UpdateCategoryDto) {
    return this.categoryModel.update(updateCategoryDto, {
      where: { id },
    });
  }

  remove(id: number) {
    return this.categoryModel.destroy({
      where: { id },
    });
  }
}
