import { Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { Student } from "src/students/students.model";

@Table({tableName:"teacher"})
export class Teacher extends Model<Teacher>{
    @Column({type:DataType.STRING})
    name!:string;

    @Column({type:DataType.STRING})
    subject!:string;

    @HasMany(()=>Student)
    student!:Student
}

