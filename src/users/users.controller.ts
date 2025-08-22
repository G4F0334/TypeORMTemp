import { Controller, Get, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('users')
export class UsersController {
	constructor(private readonly usersService: UsersService) { }
	@Get("/me")
	async me(@Request() req: AuthRequest) {
		return this.usersService.me(req.user.id);
	}
}
