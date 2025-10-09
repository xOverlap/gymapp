import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkoutLog } from './entities/workout-log.entity';
import { WorkoutsService } from './workouts.service';
import { WorkoutsController } from './workouts.controller';
import { UsersModule } from '../users/users.module';
import {
  WorkoutExercise,
  WorkoutRoutine,
} from './entities/workout-routine.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([WorkoutLog, WorkoutRoutine, WorkoutExercise]),
    UsersModule,
  ],
  providers: [WorkoutsService],
  controllers: [WorkoutsController],
  exports: [TypeOrmModule],
})
export class WorkoutsModule {}

