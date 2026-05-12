import { Module } from "@nestjs/common";
import { Usercontroller } from "./user.controller";
import { Userservice } from "./user.service";
import { SequelizeModule } from "@nestjs/sequelize";
import { User } from "./user.model";
import { Profile } from "src/profile/profile.model";

@Module({
    imports:[SequelizeModule.forFeature([User, Profile])],
    controllers:[Usercontroller],
    providers:[Userservice]
})
export class UserModule {}