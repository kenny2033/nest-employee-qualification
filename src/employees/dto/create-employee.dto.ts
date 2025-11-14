import { IsString, IsNotEmpty, IsOptional, IsArray, IsEnum, IsMongoId } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEmployeeDto {
  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Software Engineer' })
  @IsString()
  @IsNotEmpty()
  position: string;

  @ApiProperty({ example: 'junior', enum: ['junior', 'mid', 'senior'] })
  @IsString()
  @IsNotEmpty()
  @IsEnum(['junior', 'mid', 'senior'])
  level: string;

  @ApiProperty({ example: '507f1f77bcf86cd799439011' })
  @IsMongoId()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({ example: ['507f1f77bcf86cd799439012'], required: false })
  @IsOptional()
  @IsArray()
  @IsMongoId({ each: true })
  roles?: string[];
}