import { IsArray, IsInt, IsOptional, IsString, Min, MinLength } from 'class-validator';

export class NutritionPlanRequestDto {
  @IsInt()
  @Min(1)
  durationWeeks: number;

  @IsInt()
  @Min(1)
  mealsPerDay: number;

  @IsOptional()
  @IsString()
  @MinLength(3)
  culinaryStyle?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  restrictions?: string[];

  @IsOptional()
  @IsString()
  exercisePlanSummary?: string;
}

