import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { TaskEntity } from './task.entity';

/**
 * We need to authorize task access based on project->team membership.
 * For that we reuse repositories from Projects and Teams domains.
 */
import { ProjectEntity } from '../projects/project.entity';
import { TeamEntity } from '../teams/team.entity';
import { TeamMemberEntity } from '../teams/team-member.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TaskEntity, ProjectEntity, TeamEntity, TeamMemberEntity])],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
