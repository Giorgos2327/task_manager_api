import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { TeamEntity } from './team.entity';
import { TeamMemberEntity } from './team-member.entity';
import { CreateTeamDto } from './dto/create-team.dto';
import { AddTeamMemberDto } from './dto/add-team-member.dto';
import { UsersService } from '../users/users.service';
import { In } from 'typeorm';


/**
 * TeamsService
 * ============
 * Service layer for Team domain.
 * Responsibilities:
 * - Create teams
 * - Return teams owned by user
 * - Manage team membership (add/list/remove)
 *
 * IMPORTANT:
 * All authorization rules live here (service layer),
 * not scattered across controllers.
 */
@Injectable()
export class TeamsService {
  constructor(
  @InjectRepository(TeamEntity)
  private readonly teamsRepo: Repository<TeamEntity>,

  @InjectRepository(TeamMemberEntity)
  private readonly membersRepo: Repository<TeamMemberEntity>,

  private readonly usersService: UsersService,
) {}


  async createTeam(ownerId: string, dto: CreateTeamDto): Promise<TeamEntity> {
    const team = this.teamsRepo.create({
      name: dto.name,
      description: dto.description ?? null,
      ownerId,
    });

    const saved = await this.teamsRepo.save(team);

    /**
     * Best practice:
     * When a team is created, the creator should also be a member.
     * We record them as MANAGER (or MEMBER) in the membership table.
     * Ownership is still enforced via Team.ownerId.
     */
    await this.membersRepo.save(
      this.membersRepo.create({
        teamId: saved.id,
        userId: ownerId,
        roleInTeam: 'MANAGER',
      }),
    );

    return saved;
  }

  /**
 * Returns teams for the current user based on membership.
 * This is the correct behavior for "invited members".
 */


async getMyTeams(userId: string) {
  const memberships = await this.membersRepo.find({ where: { userId } });
  const teamIds = memberships.map((m) => m.teamId);

  if (teamIds.length === 0) return [];

  return this.teamsRepo.find({
    where: { id: In(teamIds) },
    order: { createdAt: 'DESC' },
  });
}



  /**
   * Authorization helper:
   * Only the team owner can manage membership.
   */
  private async assertOwner(teamId: string, requesterId: string): Promise<TeamEntity> {
    const team = await this.teamsRepo.findOne({ where: { id: teamId } });
    if (!team) throw new NotFoundException('Team not found');

    if (team.ownerId !== requesterId) {
      throw new ForbiddenException('Only the team owner can manage members');
    }

    return team;
  }

  /**
 * Authorization helper (WRITE permissions):
 * A user can manage team membership if:
 * - they are the team OWNER, OR
 * - they are a team member with roleInTeam = MANAGER
 *
 * Used for:
 * - addMember
 * - removeMember
 */
private async assertCanManageMembers(
  teamId: string,
  requesterId: string,
): Promise<TeamEntity> {
  const team = await this.teamsRepo.findOne({ where: { id: teamId } });
  if (!team) throw new NotFoundException('Team not found');

  // Owner always allowed
  if (team.ownerId === requesterId) return team;

  // Otherwise must be MANAGER within team membership table
  const membership = await this.membersRepo.findOne({
    where: { teamId, userId: requesterId },
  });

  if (!membership || membership.roleInTeam !== 'MANAGER') {
    throw new ForbiddenException('Only team managers can manage members');
  }

  return team;
}


  /**
   * Adds a user to a team (owner-only).
   */
  async addMember(teamId: string, requesterId: string, dto: AddTeamMemberDto) {
  await this.assertCanManageMembers(teamId, requesterId);


  // Resolve email -> UserEntity (UUID)
  const user = await this.usersService.findByEmail(dto.email.trim());
  if (!user) {
    throw new NotFoundException('User with this email not found');
  }

  const entity = this.membersRepo.create({
    teamId,
    userId: user.id,
    roleInTeam: dto.roleInTeam ?? 'MEMBER',
  });

  return this.membersRepo.save(entity);
}


  /**
   * Lists team members (owner-only for now).
   * Later we can allow members to list their own teams’ members.
   */
  async listMembers(teamId: string, requesterId: string) {
  await this.assertMember(teamId, requesterId);

  const members = await this.membersRepo.find({
    where: { teamId },
    order: { joinedAt: 'ASC' },
  });

  // Load user profiles for these memberships
  const users = await this.usersService.findManyByIds(
    members.map((m) => m.userId),
  );

  const userById = new Map(users.map((u) => [u.id, u]));


  // Return UI-friendly response
  return members.map((m) => {
    const u = userById.get(m.userId);
    return {
      id: m.id,
      teamId: m.teamId,
      userId: m.userId,
      email: u?.email ?? 'unknown',
      fullName: u?.fullName ?? 'unknown',
      roleInTeam: m.roleInTeam,
      joinedAt: m.joinedAt,
    };
  });
}

/**
 * Authorization helper: checks membership (owner OR team_member row).
 * Used for "read" operations (view members, view projects, etc.).
 */
async assertMember(teamId: string, requesterId: string) {
  const team = await this.teamsRepo.findOne({ where: { id: teamId } });
  if (!team) throw new NotFoundException('Team not found');

  // Owner is always a member
  if (team.ownerId === requesterId) return;

  const membership = await this.membersRepo.findOne({
    where: { teamId, userId: requesterId },
  });

  if (!membership) {
    throw new ForbiddenException('You are not a member of this team');
  }
}



  /**
   * Removes a member from a team (owner-only).
   */
  async removeMember(teamId: string, memberUserId: string, requesterId: string) {
    await this.assertCanManageMembers(teamId, requesterId);


    const existing = await this.membersRepo.findOne({
      where: { teamId, userId: memberUserId },
    });

    if (!existing) throw new NotFoundException('Member not found in team');

    // Prevent removing the owner membership record (optional but recommended)
    if (memberUserId === requesterId) {
      throw new ForbiddenException('Owner cannot remove themselves from their own team');
    }

    await this.membersRepo.remove(existing);
    return { message: 'Member removed' };
  }
}
