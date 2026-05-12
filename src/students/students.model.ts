import { BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { Teacher } from "src/teacher/teacher.model";

@Table({tableName:"student"})
export class Student extends Model<Student> {
    @Column({type:DataType.STRING})
    name!:string

    @Column({type:DataType.INTEGER})
    age!:number

    @ForeignKey(() => Teacher)
    @Column({type:DataType.INTEGER})
    teacherId!:number;


    @BelongsTo(()=> Teacher)
    teacher!:Teacher
}
