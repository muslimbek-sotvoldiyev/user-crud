import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';
import { Profile } from 'src/profile/profile.model';

@Injectable()
export class Userservice {
  constructor(
    @InjectModel(User)
    private userModel: typeof User,
    private readonly configService: ConfigService,
  ) {}
  async get() {
    let data = await this.userModel.findAll({include:[Profile]});
    if (data.length == 0) {
      return { message: 'malumotlar mavjud emas' };
    }
    return data;
  }

  async getId(id) {
    // return this.userModel.findOne(id)
    let data = await this.userModel.findByPk(id);
    if (data == null) {
      return { message: 'malumotlar mavjud emas' };
    }
    return data;
  }

  async add(data) {
    // let hashPassword = await bcrypt.hash(data.password, 10);
    // data.password = hashPassword;
    let emaildata = await this.GetDataByEmail(data.email);
    if (emaildata !== null) {
      throw new BadRequestException('bu email oldn royhatdan otgan');
    }
    let dataa = await this.userModel.create(data);
    let accesstoken = await this.GenerateAccesToken(data.email, data.id);
    let refreshtoken = await this.GenerateRefreshToken(data.email, data.id);

    return {
      message: 'qoshildi',
      data: dataa,
      token: { access: accesstoken, refresh: refreshtoken },
    };
  }

  async Login(data) {
    let emaildata = await this.GetDataByEmail(data.email);
    if (emaildata === null) {
      throw new BadRequestException('bu email oldn royhatdan otmagan');
    }
    let checkpassword = await bcrypt.compare(
      data.password,
      emaildata.dataValues.password,
    );
    if (checkpassword == false) {
      throw new BadRequestException('parol xato');
    }

    let accesstoken = await this.GenerateAccesToken(
      emaildata.dataValues.email,
      emaildata.dataValues.id,
    );
    let refreshtoken = await this.GenerateRefreshToken(
      emaildata.dataValues.email,
      emaildata.dataValues.id,
    );

    return {
      message: 'login pagesi',
      data: emaildata,
      token: { access: accesstoken, refresh: refreshtoken },
    };
  }

  async DeleteData(idd) {
    let iddata = await this.userModel.findByPk(idd);
    if (iddata == null) {
      return { message: 'malumot mavjud emas' };
    }
    await this.userModel.destroy({ where: { id: idd } });
    return { message: 'ochirildi' };
  }

  // async update(data, id) {
  //   let iddata = await this.userModel.findByPk(id);
  //   if (iddata == null) {
  //     return { message: 'malumot mavjud emas' };
  //   }
  //   let updatedata = {
  //     name: iddata.dataValues.name,
  //     email: iddata.dataValues.email,
  //     password: iddata.dataValues.password,
  //     age: iddata.dataValues.age,
  //   };
  //   if (data.newpassword && data.oldpassword) {
  //     let hashpasswordupdate = await bcrypt.compare(
  //       data.oldpassword,
  //       iddata.dataValues.password,
  //     );
  //     if (hashpasswordupdate == true) {
  //       updatedata.password = await bcrypt.hash(data.newpassword, 10);
  //     } else {
  //       return { message: 'parol xato' };
  //     }
  //   }
  //   const [updated] = await this.userModel.update(updatedata, {
  //     where: { id },
  //   });
  //   if (updated === 0) {
  //     throw new NotFoundException(` bu ${id} dagi malumot yoq`);
  //   }
  //   return await this.getId(id);
  // }

  async update(data, id) {
  const iddata = await this.userModel.findByPk(id);

  if (!iddata) {
    return { message: 'malumot mavjud emas' };
  }

  const updatedata = {
    name: data.name ?? iddata.name,
    email: data.email ?? iddata.email,
  };

  const [updated] = await this.userModel.update(updatedata, {
    where: { id },
  });

  if (updated === 0) {
    throw new NotFoundException(`bu ${id} dagi malumot yoq`);
  }

  return await this.getId(id);
}


  async GetMe(data) {
    console.log('====================================');
    console.log(data, data.email);
    console.log('====================================');
    let emaildata = await this.GetDataByEmail(data.email);
    console.log('====================================');
    console.log(emaildata);
    console.log('====================================');
    if (emaildata == null) {
      throw new BadRequestException('malumot yoq');
    }
    return emaildata;
  }

  async GetDataByEmail(email) {
    let data = await this.userModel.findOne({ where: { email: email } });
    if (data == null) {
      return null;
    }
    return data;
  }

  async GenerateAccesToken(email, id) {
    let token = await this.configService.get('JWT_ACCESS_TOKEN');
    let expiresIn = await this.configService.get('EXPIRES_IN_ACCESS');
    return jwt.sign({ email: email, id: id }, token, {
      expiresIn: expiresIn,
    });
  }

  async GenerateRefreshToken(email, id) {
    let token = await this.configService.get('JWT_REFRESH_TOKEN');
    let expiresIn = await this.configService.get('EXPIRES_IN_REFRESH');

    console.log('====================================');
    console.log(token);
    console.log('====================================');
    return jwt.sign({ email: email, id: id }, token, {
      expiresIn: expiresIn,
    });
  }
}
