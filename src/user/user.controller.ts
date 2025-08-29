import { Controller , Get, Post } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
constructor(private readonly userService: UserService){}

 @Get("register")
UserRegister(){ 
     return this.userService.UserRegister(); 
}

@Post("login")
UserLogin(){ 
     return this.userService.UserLogin(); 
}

}
