import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  name?: string;

  @Column({ nullable: true })
  gender?: string;

  @Column({ type: 'int', nullable: true })
  age?: number;

  @Column({ type: 'float', nullable: true })
  heightCm?: number;

  @Column({ type: 'float', nullable: true })
  weightKg?: number;

  @Column({ nullable: true })
  goal?: string;

  @Column({ nullable: true })
  activityLevel?: string;

  @Column({ type: 'int', default: 3 })
  mealsPerDay: number;

  @Column({ type: 'simple-array', nullable: true })
  equipment?: string[];

  @Column({ type: 'jsonb', nullable: true })
  nutritionGoals?: Record<string, any>;

  @Column({ type: 'jsonb', nullable: true })
  exercisePreferences?: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

