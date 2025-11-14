import { Model, Types } from 'mongoose';
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Qualification, QualificationDocument } from './schemas/qualification.schema';
import { CreateQualificationDto } from './dto/create-qualification.dto';
import { UpdateQualificationDto } from './dto/update-qualification.dto';

@Injectable()
export class QualificationsService {
  constructor(@InjectModel(Qualification.name) private qualificationModel: Model<QualificationDocument>) {}

  async create(createQualificationDto: CreateQualificationDto): Promise<Qualification> {
    try {
      console.log('Creating qualification with data:', createQualificationDto);
      
      // Validate employeeId is a valid ObjectId
      if (!Types.ObjectId.isValid(createQualificationDto.employeeId)) {
        throw new BadRequestException('Invalid employee ID format');
      }

      const createdQualification = new this.qualificationModel({
        ...createQualificationDto,
        employeeId: new Types.ObjectId(createQualificationDto.employeeId)
      });
      
      const savedQualification = await createdQualification.save();
      
      // Use findOne with the saved ID to ensure we get the populated document
      const qualification = await this.qualificationModel.findOne({ _id: savedQualification._id })
        .populate('employeeId', 'name position')
        .exec();
      
      if (!qualification) {
        throw new NotFoundException('Qualification not found after creation');
      }
      
      return qualification;
    } catch (error) {
      console.error('Error creating qualification:', error);
      throw error;
    }
  }

  async findAll(): Promise<Qualification[]> {
    return this.qualificationModel.find()
      .populate('employeeId', 'name position')
      .exec();
  }

  async findOne(id: string): Promise<Qualification> {
    const qualification = await this.qualificationModel.findById(id)
      .populate('employeeId', 'name position')
      .exec();
    
    if (!qualification) {
      throw new NotFoundException(`Qualification with ID ${id} not found`);
    }
    return qualification;
  }

  async update(id: string, updateQualificationDto: UpdateQualificationDto): Promise<Qualification> {
    const updateData: any = { ...updateQualificationDto };
    
    // Convert employeeId to ObjectId if provided
    if (updateQualificationDto.employeeId) {
      if (!Types.ObjectId.isValid(updateQualificationDto.employeeId)) {
        throw new BadRequestException('Invalid employee ID format');
      }
      updateData.employeeId = new Types.ObjectId(updateQualificationDto.employeeId);
    }

    const updatedQualification = await this.qualificationModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .populate('employeeId', 'name position')
      .exec();
    
    if (!updatedQualification) {
      throw new NotFoundException(`Qualification with ID ${id} not found`);
    }
    return updatedQualification;
  }

  async remove(id: string): Promise<Qualification> {
    const deletedQualification = await this.qualificationModel.findByIdAndDelete(id).exec();
    if (!deletedQualification) {
      throw new NotFoundException(`Qualification with ID ${id} not found`);
    }
    return deletedQualification;
  }

  async getEmployeeQualifications(employeeId: string): Promise<Qualification[]> {
    if (!Types.ObjectId.isValid(employeeId)) {
      throw new BadRequestException('Invalid employee ID format');
    }
    
    return this.qualificationModel.find({ employeeId: new Types.ObjectId(employeeId) })
      .populate('employeeId', 'name position')
      .exec();
  }

  async getEmployeeQualificationsSummary(employeeId: string): Promise<Qualification[]> {
    return this.getEmployeeQualifications(employeeId);
  }
}