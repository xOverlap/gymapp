import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common';
import { DailyStatsService } from './daily-stats.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UsersService } from '../users/users.service';
import { UpdateDailyStatsDto } from './dto/update-daily-stats.dto';

@UseGuards(JwtAuthGuard)
@Controller('daily-stats')
export class DailyStatsController {
  constructor(
    private readonly dailyStatsService: DailyStatsService,
    private readonly usersService: UsersService,
  ) {}

  @Get()
  async getToday(@CurrentUser() user: { id: string }) {
    const entity = await this.usersService.getOrFail(user.id);
    return this.dailyStatsService.getTodayStats(entity);
  }

  @Put()
  async updateToday(
    @CurrentUser() user: { id: string },
    @Body() dto: UpdateDailyStatsDto,
  ) {
    const entity = await this.usersService.getOrFail(user.id);
    return this.dailyStatsService.updateTodayStats(entity, dto);
  }
}

