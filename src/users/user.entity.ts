import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';
import { Role } from './role.enum';

/**
 * UserEntity
 * ==========
 * Persistence + Domain model for users.
 * This entity defines the database schema (Model-First approach).
 */
@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 120 })
  fullName!: string;

  @Column({ unique: true })
  email!: string;

  /**
   * Password is stored ONLY as a hash (bcrypt).
   */
  @Column()
  passwordHash!: string;

  /**
   * Role-Based Access Control (RBAC).
   */
  @Column({
    type: 'enum',
    enum: Role,
    default: Role.MEMBER,
  })
  role!: Role;

  @CreateDateColumn()
  createdAt!: Date;
}
