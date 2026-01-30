import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Unique } from 'typeorm';

/**
 * TeamMemberEntity
 * ================
 * Join table for Team <-> User membership (Many-to-Many modeled explicitly).
 *
 * Why explicit join entity (instead of @ManyToMany)?
 * - We can store extra attributes like roleInTeam, joinedAt, invitedBy, etc.
 * - This is closer to real-world systems and looks great in a final project.
 */
@Entity('team_members')
@Unique(['teamId', 'userId']) // Prevents the same user being added twice to the same team
export class TeamMemberEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  /** The team this membership belongs to */
  @Column({ type: 'uuid' })
  teamId!: string;

  /** The user that is a member of the team */
  @Column({ type: 'uuid' })
  userId!: string;

  /**
   * Role within the team (team-scoped role, not global RBAC).
   * OWNER is stored conceptually via Team.ownerId, but we keep MEMBER/MANAGER here.
   */
  @Column({ type: 'varchar', length: 30, default: 'MEMBER' })
  roleInTeam!: 'MEMBER' | 'MANAGER';

  @CreateDateColumn()
  joinedAt!: Date;
}
