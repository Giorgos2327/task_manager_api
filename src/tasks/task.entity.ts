import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { TaskStatus } from './task-status.enum';

/**
 * TaskEntity
 * ==========
 * Domain + persistence model for tasks.
 *
 * A task belongs to a project via projectId.
 * It can optionally be assigned to a user (assigneeId).
 */
@Entity('tasks')
export class TaskEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  /** Project to which this task belongs */
  @Column({ type: 'uuid' })
  projectId!: string;

  @Column({ length: 200 })
  title!: string;

  @Column({ type: 'text', nullable: true })
  description?: string | null;

  /** Workflow status */
  @Column({ type: 'enum', enum: TaskStatus, default: TaskStatus.TODO })
  status!: TaskStatus;

  /** Optional assignment */
  @Column({ type: 'uuid', nullable: true })
  assigneeId?: string | null;

  /** Auditing fields (useful for final project reports) */
  @Column({ type: 'uuid' })
  createdBy!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
