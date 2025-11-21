import { SetMetadata } from "@nestjs/common";

export const checkPolicy= (handler: any) => SetMetadata('policyHandler',handler)