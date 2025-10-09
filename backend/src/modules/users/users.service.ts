import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { UpdateStatsDto } from './dto/update-stats.dto';

const DEFAULT_GOALS = {
  calories: 2200,
  protein: 165,
  carbs: 220,
  fats: 73,
  steps: 10000,
  activeMinutes: 60,
  water: 8,
};

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async createUser(params: {
    email: string;
    password: string;
    name?: string;
  }): Promise<User> {
    const hashedPassword = await bcrypt.hash(params.password, 12);
    const user = this.usersRepository.create({
      email: params.email.toLowerCase(),
      password: hashedPassword,
      name: params.name,
      nutritionGoals: DEFAULT_GOALS,
      mealsPerDay: 3,
    });

    return this.usersRepository.save(user);
  }

  findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { email: email.toLowerCase() },
    });
  }

  findById(id: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }

  async getOrFail(id: string): Promise<User> {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }
    return user;
  }

  async updateStats(userId: string, dto: UpdateStatsDto) {
    const user = await this.findById(userId);
    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    const nextUser = this.usersRepository.merge(user, {
      ...dto,
      equipment: dto.equipment ?? user.equipment,
      nutritionGoals: dto.nutritionGoals ?? user.nutritionGoals,
      exercisePreferences: dto.exercisePreferences ?? user.exercisePreferences,
    });

    const saved = await this.usersRepository.save(nextUser);
    return this.buildProfileResponse(saved);
  }

  buildProfileResponse(user?: User | null) {
    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }
    return {
      profile: {
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt,
      },
      stats: this.buildStatsPayload(user),
    };
  }

  buildStatsPayload(user: User) {
    return {
      weight: user.weightKg ?? 70,
      height: user.heightCm ?? 170,
      age: user.age ?? 25,
      gender: user.gender ?? 'no especificado',
      goal: user.goal ?? 'mantenerse saludable',
      activityLevel: user.activityLevel ?? 'moderado',
      mealsPerDay: user.mealsPerDay ?? 3,
      equipment: user.equipment ?? [],
      goals: user.nutritionGoals ?? DEFAULT_GOALS,
      exercisePreferences: user.exercisePreferences ?? {},
    };
  }
}

