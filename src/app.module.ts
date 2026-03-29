import { Module } from '@nestjs/common';
import { User } from './users/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { EmailModule } from './email/email.module';

@Module({
  imports:  [TypeOrmModule.forRoot({
    type : 'sqlite',
    database : 'db.sqlite',
    synchronize : false, 
    entities  : [User]
  }),
  UsersModule,
  EmailModule
]
})
export class AppModule {}
