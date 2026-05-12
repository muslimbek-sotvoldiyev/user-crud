import jwt from 'jsonwebtoken';

import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class Guard implements CanActivate {
  constructor(private readonly configServise: ConfigService) {}
  canActivate(content: ExecutionContext):boolean {
    let req = content.switchToHttp().getRequest();
    let token = req.headers.authorization;
    if (!token) {
      throw new UnauthorizedException('token yoq');
    } else {
      try {
        let token2 = token.split(' ')[1];
        let result = jwt.verify(token2, this.configServise.get('JWT_ACCESS_TOKEN'));
        console.log('====================================');
        console.log("result", result);
        console.log('====================================');
        req.user = result;
        return true
      } catch (error) {
        throw new ForbiddenException(error);
      }
    }
  }
}
