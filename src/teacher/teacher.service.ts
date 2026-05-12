import { Injectable } from '@nestjs/common';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Teacher } from './teacher.model';
import { Student } from 'src/students/students.model';

@Injectable()
export class TeacherService {
  constructor(
    @InjectModel(Teacher) 
    private readonly teacherModel:typeof Teacher
  ){}
  create(createTeacherDto: CreateTeacherDto) {
    return this.teacherModel.create(createTeacherDto as any);
  }

  findAll() {
    return this.teacherModel.findAll({include:[Student]});
  }

  findOne(id: number) {
    return this.teacherModel.findByPk(id, {include:[Student]});
  }

  update(id: number, updateTeacherDto: UpdateTeacherDto) {
    return this.teacherModel.update(updateTeacherDto as any, {
      where: { id },
    });
  }

  remove(id: number) {
    return this.teacherModel.destroy({
      where: { id },
    });
  }
}
