import { IsNotEmpty, IsString } from "class-validator";

export class CreateTeacherDto {
    @IsNotEmpty()
    @IsString()
    name!: string;

    @IsString()
    @IsNotEmpty()
    subject?: string;
}

