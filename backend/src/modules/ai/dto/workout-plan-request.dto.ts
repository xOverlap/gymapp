import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class WorkoutPlanRequestDto {
  @IsInt()
  @Min(1)
  durationWeeks: number;

  @IsOptional()
  @IsString()
  @MinLength(3)
  goalFocus?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  availableEquipment?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  availableDays?: string[];

  @IsOptional()
  @IsInt()
  @Min(10)
  sessionMinutes?: number;

  @IsOptional()
  sessionMinutesByDay?: Record<string, number>;
}

