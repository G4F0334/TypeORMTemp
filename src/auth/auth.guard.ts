import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import { IS_PUBLIC_KEY } from "src/constants";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        private jwtService: JwtService,
        private reflector: Reflector
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass()
        ]);
        if (isPublic)
            return true;

        const request = context.switchToHttp().getRequest();
        try {
            const [type, token] = request.headers.authorization.split(' ');

            if (type !== 'Bearer')
                throw new UnauthorizedException();

            if (!token)
                throw new UnauthorizedException();

            const payload = await this.jwtService.verifyAsync(token);
            request.user = payload;
            return true;
        } catch (error) {
            throw new UnauthorizedException();
        }
    }
}