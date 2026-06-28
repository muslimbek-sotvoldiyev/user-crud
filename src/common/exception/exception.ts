



import { HttpCode, HttpException } from "@nestjs/common";
export class CustomException extends HttpException{
    constructor(message:string, statusCode:number = 400){
        super(message, statusCode)
    }
}