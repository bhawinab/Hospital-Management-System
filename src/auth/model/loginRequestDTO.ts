import { ApiProperty } from '@nestjs/swagger';
export class LoginRequestDTO {
  @ApiProperty()
  email?: string;
  @ApiProperty()
  username?: string;
  @ApiProperty()
  password: string;
}
