import { BeforeAll, AfterAll, setDefaultTimeout, setWorldConstructor } from '@cucumber/cucumber';
import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module';

const app: Promise<INestApplication> = (async () => {
  const moduleFixture = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();

  const app = moduleFixture.createNestApplication();
  await app.init();
  return app;
})();

setDefaultTimeout(60 * 1000);

export class CustomWorld {
  public app: INestApplication;

  async init() {
    this.app = await app;
  }

  async cleanup() {
    // Cleanup if needed
  }
}

setWorldConstructor(CustomWorld);

BeforeAll(async function (this: CustomWorld) {
  await this.init();
});

AfterAll(async function (this: CustomWorld) {
  await this.cleanup();
  (await app).close();
});
