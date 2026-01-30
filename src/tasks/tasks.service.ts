import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { TaskEntity } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { ProjectEntity } from '../projects/project.entity';
import { TeamEntity } from '../teams/team.entity';
import { TeamMemberEntity } from '../teams/team-member.entity';

/**
 * TasksService
 * ============
 * Handles task operations and enforces authorization.
 *
 * Key rule:
 * A user can manage tasks in a project ONLY if they have access
 * to the team that owns the project.
 */
@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly tasksRepo: Repository<TaskEntity>,

    @InjectRepository(ProjectEntity)
    private readonly projectsRepo: Repository<ProjectEntity>,

    @InjectRepository(TeamEntity)
    private readonly teamsRepo: Repository<TeamEntity>,

    @InjectRepository(TeamMemberEntity)
    private readonly membersRepo: Repository<TeamMemberEntity>,
  ) {}

  /**
   * Authorization helper:
   * Validates that requester can access the project via team membership.
   */
  private async assertProjectAccess(projectId: string, requesterId: string) {
    const project = await this.projectsRepo.findOne({ where: { id: projectId } });
    if (!project) throw new NotFoundException('Project not found');

    const team = await this.teamsRepo.findOne({ where: { id: project.teamId } });
    if (!team) throw new NotFoundException('Team not found');

    // Owner always has access
    if (team.ownerId === requesterId) return { project, team };

    // Otherwise must be a team member
    const membership = await this.membersRepo.findOne({
      where: { teamId: team.id, userId: requesterId },
    });

    if (!membership) {
      throw new ForbiddenException('You are not a member of this team');
    }

    return { project, team };
  }

  /**
 * Authorization helper (CREATE permissions):
 * Only the "project manager" (project.createdBy) can create tasks.
 * Also allow the TEAM OWNER as a super-admin (recommended).
 */
/**
 * Authorization helper (WRITE):
 * Only the project "manager" (project.createdBy) can create tasks.
 * Also allow TEAM OWNER (recommended).
 */
private async assertCanCreateTasks(projectId: string, requesterId: string) {
  const project = await this.projectsRepo.findOne({ where: { id: projectId } });
  if (!project) throw new NotFoundException('Project not found');

  const team = await this.teamsRepo.findOne({ where: { id: project.teamId } });
  if (!team) throw new NotFoundException('Team not found');

  // Team owner allowed (recommended)
  if (team.ownerId === requesterId) return { project, team };

  // Project creator = project manager
  if (project.createdBy === requesterId) return { project, team };

  throw new ForbiddenException('Only the project manager can create tasks');
}




  /**
   * Creates a task under a project (member/owner only).
   */
  async create(projectId: string, requesterId: string, dto: CreateTaskDto) {
    await this.assertCanCreateTasks(projectId, requesterId);

    

    const task = this.tasksRepo.create({
      projectId,
      title: dto.title,
      description: dto.description ?? null,
      assigneeId: dto.assigneeId ?? null,
      createdBy: requesterId,
      // status defaults to TODO via entity default
    });

    return this.tasksRepo.save(task);
  }

  /**
   * Lists tasks for a project (member/owner only).
   */
  async listByProject(projectId: string, requesterId: string) {
    await this.assertProjectAccess(projectId, requesterId);

    return this.tasksRepo.find({
      where: { projectId },
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Updates task status (member/owner only).
   * Note: we also verify that the task belongs to the given project.
   */
  async updateStatus(projectId: string, taskId: string, requesterId: string, dto: UpdateTaskStatusDto) {
    await this.assertProjectAccess(projectId, requesterId);

    const task = await this.tasksRepo.findOne({ where: { id: taskId, projectId } });
    if (!task) throw new NotFoundException('Task not found');

    task.status = dto.status;
    return this.tasksRepo.save(task);
  }
}
