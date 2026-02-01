import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { UsersModule } from '../src/users/users.module';
import { Prisma, Role } from '@prisma/client';

describe('UsersController (e2e)', () => {
  let app: INestApplication;
  let mockUser : Prisma.UserCreateInput = {
    email: "test@test.com",
    username : "test",
    name: "test",
    password: "test",
    roles: Role.ADMIN
  }

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [UsersModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/users (GET)', () => {
    return request(app.getHttpServer())
      .get('/users')
      .expect(200)
  });
  it('/users (POST)', () => {
    return request(app.getHttpServer())
      .post('/users')
      .expect(201)
        .send(mockUser)

  });



});
