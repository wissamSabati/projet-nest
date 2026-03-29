import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./user.entity";
import { Module } from "@nestjs/common";
import { UsersController } from "./users.controller";
import { UsersService } from "./users.service";
import { EmailModule } from "src/email/email.module";

@Module({
  imports: [TypeOrmModule.forFeature([User]) , EmailModule],//utiliser le repository user
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}