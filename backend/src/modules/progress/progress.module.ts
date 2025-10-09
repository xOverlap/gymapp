import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProgressEntry } from './entities/progress-entry.entity';
import { ProgressService } from './progress.service';
import { ProgressController } from './progress.controller';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([ProgressEntry]), UsersModule],
  providers: [ProgressService],
  controllers: [ProgressController],
})
export class ProgressModule {}

