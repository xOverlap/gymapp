import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { NutritionService } from './nutrition.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { UsersService } from '../users/users.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { AddMealDto } from './dto/add-meal.dto';

@UseGuards(JwtAuthGuard)
@Controller('nutrition')
export class NutritionController {
  constructor(
    private readonly nutritionService: NutritionService,
    private readonly usersService: UsersService,
  ) {}

  @Get('today')
  async getToday(@CurrentUser() user: { id: string }) {
    const entity = await this.usersService.getOrFail(user.id);
    return this.nutritionService.getTodayMeals(entity);
  }

  @Post('meal')
  async addMeal(
    @CurrentUser() user: { id: string },
    @Body() dto: AddMealDto,
  ) {
    const entity = await this.usersService.getOrFail(user.id);
    return this.nutritionService.addMeal(entity, dto);
  }
}

