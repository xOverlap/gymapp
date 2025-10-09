import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('progress_entries')
@Index(['user', 'date'], { unique: true })
export class ProgressEntry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user: User;

  @Column({ type: 'date' })
  date: string;

  @Column({ type: 'float', nullable: true })
  weight?: number;

  @Column({ type: 'float', nullable: true })
  bodyFat?: number;

  @Column({ type: 'float', nullable: true })
  muscleMass?: number;

  @CreateDateColumn()
  createdAt: Date;
}

