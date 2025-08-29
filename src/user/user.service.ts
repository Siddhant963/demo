import { Injectable  , NotFoundException } from '@nestjs/common';
import { response } from 'express';

@Injectable()
export class UserService {
     private Users = [
          { 
               id: 1,
               name: 'John Doe',
               email: 'john.doe@example.com',
               password: 'password123'
          },
          { 
               id: 2,    
               name: 'Jane Smith',
               email: 'jane.smith@example.com',
               password: 'password456'
          },
          { 
               id: 3,
               name: 'Jim Beam',
               email: 'jim.beam@example.com',
               password: 'password789'
          },
          { 
               id: 4,
               name: 'John Doe',
               email: 'john.doe@example.com',
               password: 'password123'
          },
          {
               id: 5,
               name: "siddhnat",
               email: "siddhnat@gmail.com",
               password: "123456"
          }
     ];
     
     UserRegister(){ 
          return ' this api to User Register';
     }

     UserLogin(){ 
          return ' this api to User Login';
     }

     GetallUsers(){ 
          const Users =  this.Users;
          if(!Users){ 
               throw new NotFoundException("Users not found");
          }
          const response = { 
               message: "Users found successfully",
               data: Users
          }
          return response;
     }

     GetUserById(id : number){ 
          const User =  this.Users.find((user)=>user.id === id );
          if(!User){ 
               throw new NotFoundException("User not found");} 
          const response = { 
               message: "User found successfully",
               data: User
          }
          return response;
     }

   // post methord data add 
   AddUser( user: {name: string, email: string, password: string}){ 
     
     const newUser = { 
          id: this.Users.length + 1,
          ...user,
     }
     this.Users.push(newUser);
     if(!newUser){ 
          throw new NotFoundException("User not added");
     }
     const response = { 
          message: "User added successfully",
          data: newUser
     }
     return response;
   }


   // put methord api 
   UpdateUser(id: number , data: {name: string; email: string; password: string}){ 
     const index = this.Users.findIndex((u)=>u.id === id );
     if(index === -1){ 
          throw new NotFoundException("User not found");
     }
     this.Users[index] = {id , ...data};
     const responce = { 
          messege: "user Update successfully",
          data: this.Users[index],
     }
     return responce; 

   }

   patchUser(id: number , data: Partial<{name: string; email: string; password: string}>){ 
     const User = this.GetUserById(id);
     Object.assign(User , data);
   const response = { 
     messege : "User Update successfully",
     data : User,

     }
     return response;
   }

   DeleteUser(id: number){
     const index = this.Users.findIndex((s)=>s.id === id);
     if(index === -1){ 
          throw new NotFoundException("user not found");
     }
     const deletedUser = this.Users.splice(index , 1);
     const respose ={ 
          messege: "User deleted successfully",
          data: deletedUser
     }
     return respose
   }

}
