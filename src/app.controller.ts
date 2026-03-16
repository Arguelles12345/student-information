import { Controller, Get, Post, Body } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './student.entity';

@Controller()
export class AppController {

  constructor(
    @InjectRepository(Student)
    private studentRepo: Repository<Student>,
  ) {}

  @Get('students')
  getStudents() {
    return this.studentRepo.find();
  }

  @Post('students')
  createStudent(@Body() student: Student) {
    console.log("Student received:", student); // debug
    return this.studentRepo.save(student);
  }
}