import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('meal_plans')
export class MealPlan {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user: User;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  summary?: string;

  @Column({ type: 'jsonb', nullable: true })
  context?: Record<string, any>;

  @Column({ type: 'int', default: 14 })
  durationDays: number;

  @Column({ type: 'int', default: 3 })
  mealsPerDay: number;

  @Column({ type: 'jsonb', nullable: true })
  goals?: Record<string, any>;

  @OneToMany(() => MealPlanMeal, (meal) => meal.plan, {
    cascade: true,
  })
  meals: MealPlanMeal[];

  @CreateDateColumn()
  createdAt: Date;
}

@Entity('meal_plan_meals')
export class MealPlanMeal {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => MealPlan, (plan) => plan.meals, { onDelete: 'CASCADE' })
  plan: MealPlan;

  @Column({ type: 'int' })
  dayIndex: number;

  @Column()
  mealType: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'jsonb', nullable: true })
  steps?: string[];

  @Column({ type: 'jsonb', nullable: true })
  shoppingList?: string[];

  @Column({ type: 'jsonb', nullable: true })
  nutritionBreakdown?: Record<string, any>;
}

