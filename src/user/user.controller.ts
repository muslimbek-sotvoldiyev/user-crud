import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Userservice } from './user.service';
import { CreateUserDto } from './dto/createuser.dto';
import { UpdateUserDto } from './dto/updateuser.dto';
import { LoginUserDto } from './dto/loginuser.dto';
import { Guard } from 'src/common/guard/auth.guard';

@Controller('user')
export class Usercontroller {
  constructor(private readonly userservice: Userservice) {}

  @Get()
  get() {
    return this.userservice.get();
  }

  @Post()
  add(@Body() body: CreateUserDto) {
    return this.userservice.add(body);
  }

  @Post("/login")
  login(@Body() body: LoginUserDto) {
    return this.userservice.Login(body);
  }

  @UseGuards(Guard)
  @Get('/me')
  getme(@Req() req) {
    console.log(req.user);
    return this.userservice.GetMe(req.user);
  }
  
  @Get(':id')
  getId(@Param('id') id) {
    return this.userservice.getId(id);
  }

  @Delete(':id')
  delete(@Param('id') id) {
    return this.userservice.DeleteData(id);
  }

  @Put(':id')
  update(@Body() body: UpdateUserDto, @Param('id') id){
    return this.userservice.update(body, id);
  }
}
