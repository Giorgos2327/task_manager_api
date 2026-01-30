import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

/**
 * TeamEntity
 * ==========
 * Domain + persistence model for Teams.
 *
 * Model-First Approach:
 * - This entity defines the DB schema (table: teams).
 */
@Entity('teams')
export class TeamEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 120 })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description?: string | null;

  /**
   * We store ownerId to track who created/owns the team.
   * (Later we will implement Team Members relation.)
   */
  @Column({ type: 'uuid' })
  ownerId!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
