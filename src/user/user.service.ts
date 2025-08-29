import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
     UserRegister(){ 
          return ' this api to User Register';
     }

     UserLogin(){ 
          return ' this api to User Login';
     }


}
