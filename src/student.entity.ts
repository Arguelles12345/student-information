import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Student {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ nullable: true })
  dateOfBirth: string;

  @Column({ nullable: true })
  gender: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  parentNames: string;

  @Column()
  course: string;

  @Column()
  yearLevel: string;

  @Column({ nullable: true })
  section: string;

  @Column({ type: "longtext", nullable: true })
  photo: string;
}