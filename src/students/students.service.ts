import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Student } from './students.model';
import { Teacher } from 'src/teacher/teacher.model';

@Injectable()
export class StudentsService {
  constructor(
    @InjectModel(Student)
    private studentModel: typeof Student,
  ) {}
  create(createStudentDto: CreateStudentDto) {
    return this.studentModel.create(createStudentDto as any);
  }

  findAll() {
    return this.studentModel.findAll({include:[Teacher]});
  }

  findOne(id: number) {
    return this.studentModel.findByPk(id, {include:[Teacher]});
  }

  update(id: number, updateStudentDto: UpdateStudentDto) {
    return this.studentModel.update(updateStudentDto as any, {
      where: { id },
    });
  }

  remove(id: number) {
    return this.studentModel.destroy({
      where: { id },
    });
  }
}
