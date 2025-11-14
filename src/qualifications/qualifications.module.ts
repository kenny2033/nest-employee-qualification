import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { QualificationsService } from './qualifications.service';
import { QualificationsController } from './qualifications.controller';
import { Qualification, QualificationSchema } from './schemas/qualification.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Qualification.name, schema: QualificationSchema },
    ]),
  ],
  controllers: [QualificationsController],
  providers: [QualificationsService],
  exports: [QualificationsService],
})
export class QualificationsModule {}