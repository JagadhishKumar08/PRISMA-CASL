import { Body, Controller, Get, Param, Post, UseGuards } from "@nestjs/common";
import { usersService } from "./users.service";
import { User } from "@prisma/client";
import { PoliciesGuard } from "src/casl/policies.gurad";
import { checkPolicy } from "src/casl/check-policy.decorator";
import { Ability } from "@casl/ability";

@Controller('users')
@UseGuards(PoliciesGuard)
export class UsersController{
    constructor(private usersService:usersService){}

    @Get()
    @checkPolicy((ability)=>ability.can('read','User'))
    findAll(): Promise<User[]>{
        return this.usersService.findAll();
    }

    @Get(':id')
    @checkPolicy((ability)=>ability.can('read', 'User'))
    findOne(@Param('id') id:string):Promise<User | null>{
        return this.usersService.findOne(+id);
    }

    @Post()
    @checkPolicy((ability)=> ability.can('create', 'User'))
    create(@Body() userData :{email:string;password:string; role?:string}):Promise<User>{
        return this.usersService.create(userData)
    }
}