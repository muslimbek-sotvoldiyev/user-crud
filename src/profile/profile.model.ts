import { BelongsTo, Column, DataType, ForeignKey, Model, Table } from 'sequelize-typescript';
import { User } from 'src/user/user.model';

@Table({ tableName: 'profiles' })
export class Profile extends Model {
  @Column({ type: DataType.STRING })
  bio!: string;

  @Column({ type: DataType.STRING })
  avatar!: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  userId!: number;

  @BelongsTo(() => User)
  User!: User;
}