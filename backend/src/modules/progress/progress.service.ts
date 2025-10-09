import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProgressEntry } from './entities/progress-entry.entity';
import { CreateProgressDto } from './dto/create-progress.dto';
import { User } from '../users/entities/user.entity';

@Injectable()
export class ProgressService {
  constructor(
    @InjectRepository(ProgressEntry)
    private readonly progressRepository: Repository<ProgressEntry>,
  ) {}

  async getProgress(user: User) {
    const entries = await this.progressRepository.find({
      where: { user: { id: user.id } },
      order: { date: 'ASC' },
    });
    return { progress: entries };
  }

  async logProgress(user: User, dto: CreateProgressDto) {
    const entry = await this.progressRepository.save(
      this.progressRepository.create({
        user,
        date: dto.date ?? new Date().toISOString().split('T')[0],
        weight: dto.weight,
        bodyFat: dto.bodyFat,
        muscleMass: dto.muscleMass,
      }),
    );
    return { success: true, entry };
  }
}

