import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  BadRequestException
} from '@nestjs/common';
import { QualificationsService } from './qualifications.service';
import { CreateQualificationDto } from './dto/create-qualification.dto';
import { UpdateQualificationDto } from './dto/update-qualification.dto';

@Controller('qualifications')
export class QualificationsController {
  constructor(private readonly qualificationsService: QualificationsService) {}

  @Post()
  async create(@Body() createQualificationDto: CreateQualificationDto) {
    console.log('=== QUALIFICATION CREATE REQUEST ===');
    console.log('Received qualification data:', JSON.stringify(createQualificationDto, null, 2));
    console.log('Data types:', {
      title: typeof createQualificationDto.title,
      institution: typeof createQualificationDto.institution,
      year: typeof createQualificationDto.year,
      employeeId: typeof createQualificationDto.employeeId
    });
    
    // Validate required fields manually
    if (!createQualificationDto.title) {
      console.error('Title is missing');
      throw new BadRequestException('Title is required');
    }
    if (!createQualificationDto.institution) {
      console.error('Institution is missing');
      throw new BadRequestException('Institution is required');
    }
    if (!createQualificationDto.employeeId) {
      console.error('Employee ID is missing');
      throw new BadRequestException('Employee ID is required');
    }
    
    try {
      const result = await this.qualificationsService.create(createQualificationDto);
      console.log('Qualification created successfully:', result._id);
      return result;
    } catch (error) {
      console.error('Error in qualification creation:', error);
      throw error;
    }
  }

  @Get()
  findAll() {
    return this.qualificationsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.qualificationsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateQualificationDto: UpdateQualificationDto) {
    console.log('Updating qualification:', id, 'with data:', updateQualificationDto);
    return this.qualificationsService.update(id, updateQualificationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.qualificationsService.remove(id);
  }

  @Get('employee/:id')
  getEmployeeQualifications(@Param('id') id: string) {
    return this.qualificationsService.getEmployeeQualifications(id);
  }

  @Get('employee/:id/summary')
  getEmployeeQualificationsSummary(@Param('id') id: string) {
    return this.qualificationsService.getEmployeeQualificationsSummary(id);
  }
}