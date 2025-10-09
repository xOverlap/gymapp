import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { AiMessage } from './entities/ai-message.entity';
import { UsersModule } from '../users/users.module';
import { NutritionModule } from '../nutrition/nutrition.module';
import { WorkoutExercise, WorkoutRoutine } from '../workouts/entities/workout-routine.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([AiMessage, WorkoutRoutine, WorkoutExercise]),
    UsersModule,
    NutritionModule,
  ],
  controllers: [AiController],
  providers: [AiService],
})
export class AiModule {}

