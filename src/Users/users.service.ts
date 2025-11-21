import { Injectable } from "@nestjs/common";
import { Role, User } from "@prisma/client";
import { PrismaService } from "src/prisma-service";

@Injectable()
export class usersService{
    constructor(private prisma:PrismaService){}
    
    findAll():Promise<User[]>{
        return this.prisma.user.findMany();
    }

    findOne(id:number):Promise<User | null> {
        return this.prisma.user.findUnique({ where: { id } });
    }

    create(userData :{ email:string; password:string ; role?:string}){
        return this.prisma.user.create({ data:{
            email:userData.email,
            password:userData.password,
            role: userData.role ? Role[userData.role as keyof typeof Role] : Role.USER,
        },
    });
    }
}