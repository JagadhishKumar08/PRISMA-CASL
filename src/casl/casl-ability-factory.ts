import { Injectable } from '@nestjs/common';
import { Ability, AbilityBuilder, AbilityClass, ExtractSubjectType } from '@casl/ability';
import { User, Role } from '@prisma/client';

type Actions = 'manage' | 'create' | 'read' | 'update' | 'delete';
export type AppAbility = Ability<[Actions, any]>;

@Injectable()
export class CaslAbilityFactory {
  createForUser(user: User) {
    const { can, cannot, build } = new AbilityBuilder<AppAbility>(Ability as AbilityClass<AppAbility>);

    if (user.role === Role.ADMIN) {
      can('manage', 'all');
    } else {
      can('read', 'all');
      cannot('delete', 'User');
    }

    return build({
      detectSubjectType: (subject) => subject.constructor as ExtractSubjectType<any>,
    });
  }
}
