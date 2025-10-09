import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MealLog } from './entities/meal-log.entity';
import { AddMealDto } from './dto/add-meal.dto';
import { User } from '../users/entities/user.entity';
import {
  GeneratedMealPlanPayload,
  GeneratedMealEntry,
} from './interfaces/meal-plan-output';
import { MealPlan, MealPlanMeal } from './entities/meal-plan.entity';

@Injectable()
export class NutritionService {
  constructor(
    @InjectRepository(MealLog)
    private readonly mealLogRepository: Repository<MealLog>,
    @InjectRepository(MealPlan)
    private readonly mealPlanRepository: Repository<MealPlan>,
    @InjectRepository(MealPlanMeal)
    private readonly mealPlanMealsRepository: Repository<MealPlanMeal>,
  ) {}

  private getToday(): string {
    return new Date().toISOString().split('T')[0];
  }

  async getTodayMeals(user: User) {
    const today = this.getToday();
    const logs = await this.mealLogRepository.find({
      where: { user: { id: user.id }, date: today },
    });

    const meals = logs.reduce<Record<string, any[]>>((acc, log) => {
      acc[log.mealType] = log.items ?? [];
      return acc;
    }, {});

    return {
      date: today,
      meals: {
        breakfast: meals.breakfast ?? [],
        lunch: meals.lunch ?? [],
        snack: meals.snack ?? [],
        dinner: meals.dinner ?? [],
      },
    };
  }

  async addMeal(user: User, dto: AddMealDto) {
    const today = this.getToday();
    let record = await this.mealLogRepository.findOne({
      where: {
        user: { id: user.id },
        date: today,
        mealType: dto.mealType,
      },
    });

    if (!record) {
      record = this.mealLogRepository.create({
        user,
        date: today,
        mealType: dto.mealType,
        items: [],
      });
    }

    record.items = [...(record.items ?? []), dto.item];
    await this.mealLogRepository.save(record);

    return this.getTodayMeals(user);
  }

  async saveGeneratedPlan(
    user: User,
    payload: GeneratedMealPlanPayload,
  ): Promise<MealPlan> {
    // Crear y guardar el plan primero (sin cascade de meals)
    const planBase = this.mealPlanRepository.create({
      user,
      title: payload.title,
      summary: payload.summary,
      durationDays: payload.durationDays,
      mealsPerDay: payload.mealsPerDay,
      context: payload.context,
      goals: payload.goals,
    });

    const savedPlan = await this.mealPlanRepository.save(planBase);

    // Insertar meals explícitamente para evitar updates vacíos
    const mealEntities = (payload.meals ?? [])
      .filter((m) => m && typeof m.dayIndex === 'number' && !!m.mealType && !!m.title)
      .map((meal: GeneratedMealEntry) =>
        this.mealPlanMealsRepository.create({
          plan: savedPlan,
          dayIndex: meal.dayIndex,
          mealType: meal.mealType,
          title: meal.title,
          description: meal.description,
          steps: meal.steps,
          shoppingList: meal.shoppingList,
          nutritionBreakdown: meal.nutritionBreakdown,
        }),
      );

    if (mealEntities.length > 0) {
      await this.mealPlanMealsRepository.save(mealEntities);
    }

    const persisted = await this.mealPlanRepository.findOne({
      where: { id: savedPlan.id },
      relations: ['meals'],
    });

    return persisted ?? savedPlan;
  }
}

