import { Column, DataType, HasOne, Model, Table } from 'sequelize-typescript';
import { Profile } from 'src/profile/profile.model';

@Table({ tableName: 'users' })
export class User extends Model {
  @Column({ type: DataType.STRING })
  name!: string;

  @Column({ type: DataType.STRING })
  email!: string;

  @HasOne(() => Profile)
  profile!: Profile;
}