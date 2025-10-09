import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { WorkoutsService } from './workouts.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UsersService } from '../users/users.service';

@UseGuards(JwtAuthGuard)
@Controller('workouts')
export class WorkoutsController {
  constructor(
    private readonly workoutsService: WorkoutsService,
    private readonly usersService: UsersService,
  ) {}

  @Get()
  async getWorkouts(@CurrentUser() user: { id: string }) {
    const entity = await this.usersService.getOrFail(user.id);
    return this.workoutsService.getWorkouts(entity);
  }

  @Post()
  async logWorkout(
    @CurrentUser() user: { id: string },
    @Body() workout: Record<string, any>,
  ) {
    const entity = await this.usersService.getOrFail(user.id);
    return this.workoutsService.logWorkout(entity, workout);
  }
}

