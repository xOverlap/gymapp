import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { UsersService } from '../modules/users/users.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);

  const email = 'demo@gymapp.dev';
  const existing = await usersService.findByEmail(email);

  if (!existing) {
    await usersService.createUser({
      email,
      password: 'Demo1234!',
      name: 'Demo Coach',
    });
    console.log('Usuario demo creado:', email);
  } else {
    console.log('Usuario demo ya existe:', email);
  }

  await app.close();
}

bootstrap().catch((error) => {
  console.error('Error en seed', error);
  process.exit(1);
});

