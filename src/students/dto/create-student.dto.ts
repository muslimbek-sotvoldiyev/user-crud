import { IsNotEmpty } from "class-validator";
export class CreateStudentDto {
    @IsNotEmpty()
    name!:string
 
    @IsNotEmpty()
    age!:number
 
    @IsNotEmpty()
    teacherId!:number
}