import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProjectsController } from './projects.controller';
import { ProjectsService } from './projects.service';
import { ProjectEntity } from './project.entity';

/**
 * NOTE:
 * Projects are team-scoped, so ProjectsService must verify membership.
 * We reuse TeamEntity and TeamMemberEntity repositories for authorization checks.
 */
import { TeamEntity } from '../teams/team.entity';
import { TeamMemberEntity } from '../teams/team-member.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectEntity, TeamEntity, TeamMemberEntity])],
  controllers: [ProjectsController],
  providers: [ProjectsService],
})
export class ProjectsModule {}
