import { Injectable } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { Profile } from './profile.model';
import { InjectModel } from '@nestjs/sequelize';
import { User } from 'src/user/user.model';

@Injectable()
export class ProfileService {
  constructor(
    @InjectModel(Profile) private readonly profileModel: typeof Profile) {}
  async create(createProfileDto: CreateProfileDto) {
    return await this.profileModel.create(createProfileDto as any);
  }

  async findAll() {
    return await this.profileModel.findAll({include:[User]});
  }

  async findOne(id: number) {
    return await this.profileModel.findByPk(id);
  }

  async update(id: number, updateProfileDto: UpdateProfileDto) {
    const profile = await this.profileModel.findByPk(id);
    if (!profile) {
      throw new Error('Profile not found');
    }
    return await profile.update(updateProfileDto);
  }

  async remove(id: number) {
    const profile = await this.profileModel.findByPk(id);
    if (!profile) {
      throw new Error('Profile not found');
    }
    return await profile.destroy();
  }
}
