import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { NutritionModule } from './modules/nutrition/nutrition.module';
import { WorkoutsModule } from './modules/workouts/workouts.module';
import { ProgressModule } from './modules/progress/progress.module';
import { DailyStatsModule } from './modules/daily-stats/daily-stats.module';
import { AiModule } from './modules/ai/ai.module';
import { User } from './modules/users/entities/user.entity';
import { MealLog } from './modules/nutrition/entities/meal-log.entity';
import {
  MealPlan,
  MealPlanMeal,
} from './modules/nutrition/entities/meal-plan.entity';
import { WorkoutLog } from './modules/workouts/entities/workout-log.entity';
import {
  WorkoutExercise,
  WorkoutRoutine,
} from './modules/workouts/entities/workout-routine.entity';
import { ProgressEntry } from './modules/progress/entities/progress-entry.entity';
import { DailyStat } from './modules/daily-stats/entities/daily-stat.entity';
import { AiMessage } from './modules/ai/entities/ai-message.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('POSTGRES_HOST', 'localhost'),
        port: configService.get<number>('POSTGRES_PORT', 5432),
        username: configService.get<string>('POSTGRES_USER', 'postgres'),
        password: configService.get<string>('POSTGRES_PASSWORD', 'postgres'),
        database: configService.get<string>('POSTGRES_DB', 'gymapp'),
        entities: [
          User,
          MealLog,
          MealPlan,
          MealPlanMeal,
          WorkoutLog,
          WorkoutRoutine,
          WorkoutExercise,
          ProgressEntry,
          DailyStat,
          AiMessage,
        ],
        synchronize: configService.get<string>('NODE_ENV') !== 'production',
      }),
    }),
    AuthModule,
    UsersModule,
    NutritionModule,
    WorkoutsModule,
    ProgressModule,
    DailyStatsModule,
    AiModule,
  ],
})
export class AppModule {}

