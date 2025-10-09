import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NutritionController } from './nutrition.controller';
import { NutritionService } from './nutrition.service';
import { MealLog } from './entities/meal-log.entity';
import { UsersModule } from '../users/users.module';
import { MealPlan, MealPlanMeal } from './entities/meal-plan.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([MealLog, MealPlan, MealPlanMeal]),
    UsersModule,
  ],
  controllers: [NutritionController],
  providers: [NutritionService],
  exports: [NutritionService, TypeOrmModule],
})
export class NutritionModule {}

