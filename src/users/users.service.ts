import { EmailService } from './../email/email.service';
import { Body, Injectable } from '@nestjs/common';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
   constructor (@InjectRepository(User) private userRepository : Repository<User>, private EmailService : EmailService){  //injecter le repo pour acceder à la bdd  
   }
   async createUser (@Body() userData : CreateUserDto ) : Promise<void>
   {
      const user = new User()
      user.email = userData.email
      user.name = userData.email.split('@')[0]
      user.handle = user.name
      user.registrationToken = crypto.randomUUID() //générer un token aléatoire pour la vérification de l'email
      await this.userRepository.save(user)
      await this.EmailService.sendSignupEmail(user.email , user.registrationToken)
   }
}