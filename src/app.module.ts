import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

import { AppController } from './app.controller';
import { Student } from './student.entity';

@Module({
  imports: [
  TypeOrmModule.forRoot({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: '',
    database: 'nikkoStudentList',
    entities: [Student],
    synchronize: false,
  }),

  TypeOrmModule.forFeature([Student]),

    // ✅ COMMA ABOVE is important
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, 'public'),
    }),
  ],

  controllers: [AppController],
})
export class AppModule {}