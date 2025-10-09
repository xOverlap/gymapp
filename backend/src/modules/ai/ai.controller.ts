import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AiService } from './ai.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ChatDto } from './dto/chat.dto';
import { NutritionPlanRequestDto } from './dto/nutrition-plan-request.dto';
import { WorkoutPlanRequestDto } from './dto/workout-plan-request.dto';

@UseGuards(JwtAuthGuard)
@Controller()
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('chat')
  chat(@CurrentUser() user: { id: string }, @Body() dto: ChatDto) {
    return this.aiService.chat(user.id, dto);
  }

  @Post('ai/nutrition-plan')
  generateNutritionPlan(
    @CurrentUser() user: { id: string },
    @Body() dto: NutritionPlanRequestDto,
  ) {
    return this.aiService.generateNutritionPlan(user.id, dto);
  }

  @Post('ai/workout-plan')
  generateWorkoutPlan(
    @CurrentUser() user: { id: string },
    @Body() dto: WorkoutPlanRequestDto,
  ) {
    return this.aiService.generateWorkoutPlan(user.id, dto);
  }
}

