import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { EmployeesModule } from './employees/employees.module';
import { QualificationsModule } from './qualifications/qualifications.module';
import { RolesModule } from './roles/roles.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(process.env.DATABASE_URL || 'mongodb://localhost:27017/employee-qualification'),
    UsersModule,
    EmployeesModule,
    QualificationsModule,
    RolesModule,
  ],
})
export class AppModule {}