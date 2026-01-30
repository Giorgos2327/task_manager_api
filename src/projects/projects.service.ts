import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ProjectEntity } from './project.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { TeamEntity } from '../teams/team.entity';
import { TeamMemberEntity } from '../teams/team-member.entity';

/**
 * ProjectsService
 * ===============
 * Service layer for Projects domain.
 *
 * IMPORTANT (Final project requirement):
 * - All authorization rules live here (service layer).
 * - Controllers remain thin (just request/response).
 */
@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(ProjectEntity)
    private readonly projectsRepo: Repository<ProjectEntity>,

    @InjectRepository(TeamEntity)
    private readonly teamsRepo: Repository<TeamEntity>,

    @InjectRepository(TeamMemberEntity)
    private readonly membersRepo: Repository<TeamMemberEntity>,
  ) {}

  /**
   * Authorization helper:
   * A user can access a team if:
   * - they are the team owner, OR
   * - they exist in team_members for that team
   */
  private async assertTeamAccess(teamId: string, requesterId: string): Promise<TeamEntity> { 
    const team = await this.teamsRepo.findOne({ where: { id: teamId } });
    if (!team) throw new NotFoundException('Team not found');

    if (team.ownerId === requesterId) return team;

    const membership = await this.membersRepo.findOne({
      where: { teamId, userId: requesterId },
    });

    if (!membership) {
      throw new ForbiddenException('You are not a member of this team');
    }

    return team;
  }

  /**
 * Authorization helper (WRITE):
 * A user can CREATE projects in a team if:
 * - they are the team OWNER, OR
 * - they have roleInTeam = MANAGER
 */
  private async assertCanCreateProject(teamId: string, requesterId: string) {
  const team = await this.teamsRepo.findOne({ where: { id: teamId } });
  if (!team) throw new NotFoundException('Team not found');

  // Owner can always create projects
  if (team.ownerId === requesterId) return team;

  // Otherwise must be MANAGER in this team
  const membership = await this.membersRepo.findOne({
    where: { teamId, userId: requesterId },
  });

  if (!membership || membership.roleInTeam !== 'MANAGER') {
    throw new ForbiddenException('Only team managers can create projects');
  }

  return team;
  } 




  /**
   * Creates a project under a team (team members or owner).
   */
  async create(teamId: string, requesterId: string, dto: CreateProjectDto) {
    await this.assertCanCreateProject(teamId, requesterId);

    

    const project = this.projectsRepo.create({
      teamId,
      title: dto.title,
      description: dto.description ?? null,
      createdBy: requesterId,
    });

    return this.projectsRepo.save(project);
  }

  /**
   * Lists projects for a team (team members or owner).
   */
  async listByTeam(teamId: string, requesterId: string) {
    await this.assertTeamAccess(teamId, requesterId);

    return this.projectsRepo.find({
      where: { teamId },
      order: { createdAt: 'DESC' },
    });
  }
}
