import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ProgressService } from './progress.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UsersService } from '../users/users.service';
import { CreateProgressDto } from './dto/create-progress.dto';

@UseGuards(JwtAuthGuard)
@Controller('progress')
export class ProgressController {
  constructor(
    private readonly progressService: ProgressService,
    private readonly usersService: UsersService,
  ) {}

  @Get()
  async getProgress(@CurrentUser() user: { id: string }) {
    const entity = await this.usersService.getOrFail(user.id);
    return this.progressService.getProgress(entity);
  }

  @Post()
  async logProgress(
    @CurrentUser() user: { id: string },
    @Body() dto: CreateProgressDto,
  ) {
    const entity = await this.usersService.getOrFail(user.id);
    return this.progressService.logProgress(entity, dto);
  }
}

