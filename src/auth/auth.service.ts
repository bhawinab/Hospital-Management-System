import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {  UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt'; // Import bcrypt for password hashing
@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async signIn(
    email: string | null,
    username: string | null,
    pass: string,
  ): Promise<{ access_token: string , id : number}> {
    if (!email && !username) {
      throw new UnauthorizedException();
    }

    let user: any;
    if (email) {
      user = await this.usersService.findUserByEmail(email);
    } else if (username) {
      user = await this.usersService.findUserByUsername(username);
    }

    if (!user) {
      throw new UnauthorizedException();
    }

    const isMatch = await bcrypt.compare(pass, user.password);

    if (!isMatch) {
      throw new UnauthorizedException();
    }

    // If passwords match, generate and return JWT token
    const payload = {
      email: user.email,
      sub: user.id,
      username: user.username,
      role: user.roles,
      name: user.name,
    };
    return {
      access_token: await this.jwtService.signAsync(payload),
      id : user.id,
    };
  }
  async getProfile(email: string): Promise<any> {
    const user = await this.usersService.findUserByEmail(email);
    return user;
  }
}
