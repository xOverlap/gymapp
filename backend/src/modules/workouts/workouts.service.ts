import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkoutLog } from './entities/workout-log.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class WorkoutsService {
  constructor(
    @InjectRepository(WorkoutLog)
    private readonly workoutLogRepository: Repository<WorkoutLog>,
  ) {}

  async getWorkouts(user: User) {
    const workouts = await this.workoutLogRepository.find({
      where: { user: { id: user.id } },
      order: { createdAt: 'DESC' },
    });
    return {
      workouts: workouts.map((entry) => ({
        id: entry.id,
        createdAt: entry.createdAt,
        ...entry.payload,
      })),
    };
  }

  async logWorkout(user: User, payload: Record<string, any>) {
    const log = await this.workoutLogRepository.save(
      this.workoutLogRepository.create({
        user,
        payload,
      }),
    );
    return { success: true, workoutId: log.id };
  }
}

