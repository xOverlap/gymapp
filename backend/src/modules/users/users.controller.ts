import { Controller, Get, Put, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UpdateStatsDto } from './dto/update-stats.dto';

@UseGuards(JwtAuthGuard)
@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  async getProfile(@CurrentUser() user: { id: string }) {
    const entity = await this.usersService.getOrFail(user.id);
    return this.usersService.buildProfileResponse(entity);
  }

  @Put('stats')
  async updateStats(
    @CurrentUser() user: { id: string },
    @Body() dto: UpdateStatsDto,
  ) {
    return this.usersService.updateStats(user.id, dto);
  }
}

