import { IsString, IsNotEmpty, IsInt, Min, Max, IsOptional, IsArray } from 'class-validator';

export class CreateQualificationDto {
  @IsString({ message: 'title must be a string' })
  @IsNotEmpty({ message: 'title should not be empty' })
  title: string;

  @IsString({ message: 'institution must be a string' })
  @IsNotEmpty({ message: 'institution should not be empty' })
  institution: string;

  @IsInt({ message: 'year must be an integer number' })
  @Min(1900, { message: 'year must not be less than 1900' })
  @Max(2025, { message: 'year must not be greater than 2025' })
  year: number;

  @IsString({ message: 'employeeId must be a string' })
  @IsNotEmpty({ message: 'employeeId should not be empty' })
  employeeId: string;

  @IsString()
  @IsOptional()
  type?: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  skillsGained?: string[];
}