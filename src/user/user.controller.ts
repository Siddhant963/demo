import { Body, Controller , Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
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

@Get("GetallUser")
GetallUsers(){ 
     return this.userService.GetallUsers();
}

@Get(":id")
GetUserById(@Param("id") id: string){ 
     return this.userService.GetUserById( Number(id));
}

@Post("addUser")
AddUser(@Body() body: {name: string; email: string; password: string}){ 
     return this.userService.AddUser(body);


}

@Put(":id")
UpadateUser(@Param('id') id : string , @Body() body:{name: string; email: string; password: string}){
     return this.userService.UpdateUser(Number(id) , body )
}

@Patch(":id")
PatechUser(@Param('id') id: string , @Body() body:{name: string; email: string; password: string}){ 
     return this.userService.patchUser(Number(id) , body )
}

@Delete(':id')
DeleteUser(@Param('id') id : string){ 
     return this.userService.DeleteUser(Number(id))
}



}
