import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DailyStat } from './entities/daily-stat.entity';
import { UpdateDailyStatsDto } from './dto/update-daily-stats.dto';
import { User } from '../users/entities/user.entity';

@Injectable()
export class DailyStatsService {
  constructor(
    @InjectRepository(DailyStat)
    private readonly dailyStatsRepository: Repository<DailyStat>,
  ) {}

  private getToday() {
    return new Date().toISOString().split('T')[0];
  }

  async getTodayStats(user: User) {
    const today = this.getToday();
    let stats = await this.dailyStatsRepository.findOne({
      where: { user: { id: user.id }, date: today },
      relations: ['user'],
    });

    if (!stats) {
      stats = this.dailyStatsRepository.create({
        user,
        date: today,
        water: 0,
        steps: 0,
        activeMinutes: 0,
      });
      await this.dailyStatsRepository.save(stats);
    }

    return { date: today, stats: this.mapStats(stats) };
  }

  async updateTodayStats(user: User, dto: UpdateDailyStatsDto) {
    const today = this.getToday();
    let stats = await this.dailyStatsRepository.findOne({
      where: { user: { id: user.id }, date: today },
      relations: ['user'],
    });

    if (!stats) {
      stats = this.dailyStatsRepository.create({ user, date: today });
    }

    stats.water = dto.water ?? stats.water ?? 0;
    stats.steps = dto.steps ?? stats.steps ?? 0;
    stats.activeMinutes = dto.activeMinutes ?? stats.activeMinutes ?? 0;

    await this.dailyStatsRepository.save(stats);
    return { date: today, stats: this.mapStats(stats) };
  }

  private mapStats(stats: DailyStat) {
    return {
      water: stats.water ?? 0,
      steps: stats.steps ?? 0,
      activeMinutes: stats.activeMinutes ?? 0,
    };
  }
}

