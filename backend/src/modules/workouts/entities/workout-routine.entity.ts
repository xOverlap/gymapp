import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('workout_routines')
export class WorkoutRoutine {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user: User;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'int', default: 14 })
  durationDays: number;

  @Column({ type: 'jsonb', nullable: true })
  context?: Record<string, any>;

  @OneToMany(() => WorkoutExercise, (exercise) => exercise.routine, {
    cascade: true,
  })
  exercises: WorkoutExercise[];

  @CreateDateColumn()
  createdAt: Date;
}

@Entity('workout_exercises')
export class WorkoutExercise {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => WorkoutRoutine, (routine) => routine.exercises, {
    onDelete: 'CASCADE',
  })
  routine: WorkoutRoutine;

  @Column({ type: 'int' })
  dayIndex: number;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  instructions?: string;

  @Column({ type: 'jsonb', nullable: true })
  benefits?: string[];

  @Column({ type: 'jsonb', nullable: true })
  implications?: string[];

  @Column({ type: 'float', nullable: true })
  caloriesEstimate?: number;

  @Column({ type: 'simple-array', nullable: true })
  equipment?: string[];
}

