import { Model, Types } from 'mongoose';
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Employee, EmployeeDocument } from './schemas/employee.schema';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(@InjectModel(Employee.name) private employeeModel: Model<EmployeeDocument>) {}

  async create(createEmployeeDto: CreateEmployeeDto): Promise<Employee> {
    console.log('Creating employee with data:', createEmployeeDto);
    
    const createdEmployee = new this.employeeModel({
      ...createEmployeeDto,
      userId: new Types.ObjectId(createEmployeeDto.userId),
      roles: createEmployeeDto.roles?.map(roleId => new Types.ObjectId(roleId)) || []
    });
    
    const savedEmployee = await createdEmployee.save();
    
    // Use findOne with the saved ID to ensure we get the populated document
    const employee = await this.employeeModel.findOne({ _id: savedEmployee._id })
      .populate('userId', 'email')
      .populate('roles', 'name category')
      .exec();
    
    if (!employee) {
      throw new NotFoundException('Employee not found after creation');
    }
    
    return employee;
  }

  async findAll(): Promise<Employee[]> {
    const employees = await this.employeeModel.find()
      .populate('userId', 'email')
      .populate('roles', 'name category')
      .exec();
    
    console.log('Found employees:', employees.length);
    console.log('First employee roles:', employees[0]?.roles);
    return employees;
  }

  async findOne(id: string): Promise<Employee> {
    const employee = await this.employeeModel.findById(id)
      .populate('userId', 'email')
      .populate('roles', 'name category')
      .exec();
    
    if (!employee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    return employee;
  }

  async update(id: string, updateEmployeeDto: UpdateEmployeeDto): Promise<Employee> {
    const updateData: any = { ...updateEmployeeDto };
    
    if (updateEmployeeDto.userId) {
      updateData.userId = new Types.ObjectId(updateEmployeeDto.userId);
    }
    
    if (updateEmployeeDto.roles) {
      updateData.roles = updateEmployeeDto.roles.map(roleId => new Types.ObjectId(roleId));
    }

    const updatedEmployee = await this.employeeModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .populate('userId', 'email')
      .populate('roles', 'name category')
      .exec();
    
    if (!updatedEmployee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    return updatedEmployee;
  }

  async remove(id: string): Promise<Employee> {
    const deletedEmployee = await this.employeeModel.findByIdAndDelete(id).exec();
    if (!deletedEmployee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    return deletedEmployee;
  }
}