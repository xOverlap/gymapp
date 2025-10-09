import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export type MealItem = {
  name: string;
  calories?: number;
  macros?: Record<string, number>;
  notes?: string;
};

@Entity('meal_logs')
@Index(['user', 'date', 'mealType'], { unique: true })
export class MealLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user: User;

  @Column({ type: 'date' })
  date: string;

  @Column()
  mealType: string;

  @Column({ type: 'jsonb', default: () => `'[]'` })
  items: MealItem[];

  @CreateDateColumn()
  createdAt: Date;
}

