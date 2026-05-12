import { Column, DataType, Model, Table, HasMany } from 'sequelize-typescript';
import { Product } from 'src/product/product.model';

@Table({ tableName: 'category' })
export class Category extends Model<Category> {
  @Column({ type: DataType.STRING })
  name!: string;

  @HasMany(() => Product)
  products!: Product[];
}
