import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProductModule } from './product/product.module';
import { ProfileModule } from './profile/profile.module';
import { CategoryModule } from './category/category.module';
import { TeacherModule } from './teacher/teacher.module';
import { StudentsModule } from './students/students.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
  
SequelizeModule.forRoot({
  dialect: 'postgres',
  uri: process.env.DATABASE_URL,
  autoLoadModels: true,
  synchronize: true,
}),
    // sync: { force: true },
    UserModule,
    ProfileModule,
    // ProductModule,
    // CategoryModule,
    // TeacherModule,
    // StudentsModule,
  ],
})
export class AppModule {}
