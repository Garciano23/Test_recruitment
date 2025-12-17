import { loadFeature, defineFeature } from 'jest-cucumber';
import * as request from 'supertest';
import { app } from '../../setup-jest';
import { expect } from 'chai';

const feature = loadFeature('test/features/auth.feature');

defineFeature(feature, test => {
  let response: any;
  let testUser: any;
  let authToken: string;

  test('Registrar um novo usuário com sucesso', ({ given, when, then }) => {
    given('que eu tenho um novo usuário', () => {
      testUser = {
        name: 'Test User',
        email: `test${Date.now()}@example.com`,
        password: 'password123',
      };
    });

    when('eu faço uma requisição POST para "/auth/register" com os dados do usuário', async () => {
      response = await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser);
    });

    then('o status da resposta deve ser 201', () => {
      expect(response.status).to.equal(201);
    });

    then('a resposta deve conter um token de acesso', () => {
      expect(response.body).to.have.property('access_token');
      expect(response.body.access_token).to.be.a('string');
      authToken = response.body.access_token;
    });
  });

  test('Tentar registrar um usuário com email já existente', ({ given, when, then }) => {
    given('que já existe um usuário cadastrado', async () => {
      testUser = {
        name: 'Existing User',
        email: 'existing@example.com',
        password: 'password123',
      };
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser);
    });

    when('eu tento me registrar com o mesmo email', async () => {
      response = await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser);
    });

    then('o status da resposta deve ser 400', () => {
      expect(response.status).to.equal(400);
    });

    then('a mensagem de erro deve indicar que o email já está em uso', () => {
      expect(response.body.message).to.include('already exists');
    });
  });

  // Adicione os outros cenários seguindo o mesmo padrão
});
