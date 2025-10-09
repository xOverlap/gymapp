import {
  IsArray,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { MealItem } from '../entities/meal-log.entity';

class MealItemDto implements MealItem {
  @IsString()
  name: string;

  @IsOptional()
  @IsNumber()
  calories?: number;

  @IsOptional()
  @IsNumber()
  protein?: number;

  @IsOptional()
  @IsNumber()
  carbs?: number;

  @IsOptional()
  @IsNumber()
  fats?: number;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  macros?: Record<string, number>;
}

export class AddMealDto {
  @IsString()
  mealType: string;

  @ValidateNested()
  @Type(() => MealItemDto)
  item: MealItemDto;
}

