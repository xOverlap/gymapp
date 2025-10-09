import { IsString, MinLength } from 'class-validator';

export class ChatDto {
  @IsString()
  @MinLength(3)
  message: string;
}

