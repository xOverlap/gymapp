import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DailyStat } from './entities/daily-stat.entity';
import { DailyStatsService } from './daily-stats.service';
import { DailyStatsController } from './daily-stats.controller';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([DailyStat]), UsersModule],
  providers: [DailyStatsService],
  controllers: [DailyStatsController],
})
export class DailyStatsModule {}

