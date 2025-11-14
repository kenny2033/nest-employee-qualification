import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type QualificationDocument = Qualification & Document;

@Schema({ timestamps: true })
export class Qualification extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  institution: string;

  @Prop({ required: true })
  year: number;

  @Prop({ type: Types.ObjectId, ref: 'Employee', required: true })
  employeeId: Types.ObjectId;

  @Prop({ default: 'degree' })
  type: string;

  @Prop({ default: 'education' })
  category: string;

  @Prop({ default: '' })
  description: string;

  @Prop([String])
  skillsGained: string[];

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const QualificationSchema = SchemaFactory.createForClass(Qualification);