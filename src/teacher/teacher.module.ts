import { Module } from '@nestjs/common';
import { TeacherService } from './teacher.service';
import { TeacherController } from './teacher.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Teacher } from './teacher.model';
import { Student } from 'src/students/students.model';

@Module({
  imports:[SequelizeModule.forFeature([Teacher, Student])],
  controllers: [TeacherController],
  providers: [TeacherService],
})
export class TeacherModule {}
