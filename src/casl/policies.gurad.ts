import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { CaslAbilityFactory } from "./casl-ability-factory";
import { Observable } from "rxjs";

@Injectable()
export class PoliciesGuard implements CanActivate{
    constructor(private reflector:Reflector, private caslFactory : CaslAbilityFactory){}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const policyHandler = this.reflector.get('policyHandler', context.getHandler());
        if (!policyHandler) return true;
        
        const request = context.switchToHttp().getRequest();
        const user=request.user;

        const ability = this.caslFactory.createForUser(user);

        if(policyHandler(ability)) return true;

        throw new ForbiddenException('Access denied');
        
    }
}