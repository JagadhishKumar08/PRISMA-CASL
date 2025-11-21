import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //Fake user testing CASL
  app.use((req,res,next)=>{
    req.user={
      id:1,
      email:'admin@test.com',
      role:'ADMIN',//change to USER for testing
    };
    next();
  });
  await app.listen(3000);
}
bootstrap();
