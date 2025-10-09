import { IsInt, IsOptional, Max, Min } from 'class-validator';

export class UpdateDailyStatsDto {
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  water?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  steps?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  activeMinutes?: number;
}

