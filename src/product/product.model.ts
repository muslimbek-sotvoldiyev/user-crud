import {
  Column,
  DataType,
  Model,
  Table,
  PrimaryKey,
  AutoIncrement,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Category } from 'src/category/category.model';

@Table({ tableName: 'product' })
export class Product extends Model<Product> {
  @Column({ type: DataType.STRING })
  name!: string;

  @Column({ type: DataType.INTEGER })
  price!: number;

  @ForeignKey(() => Category)
  @Column({ type: DataType.INTEGER })
  categoryId!: number;

  @BelongsTo(() => Category)
  category!: Category;
}
