import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

/**
 * ProjectEntity
 * =============
 * Domain + persistence model for Projects.
 *
 * A project belongs to a team via teamId (foreign key in a simple form).
 * Later you can add relations (@ManyToOne) if you want.
 */
@Entity('projects')
export class ProjectEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  /** Team to which this project belongs */
  @Column({ type: 'uuid' })
  teamId!: string;

  @Column({ length: 160 })
  title!: string;

  @Column({ type: 'text', nullable: true })
  description?: string | null;

  /** Who created the project (auditing) */
  @Column({ type: 'uuid' })
  createdBy!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
