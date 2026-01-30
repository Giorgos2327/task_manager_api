import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';

/**
 * ProjectsController
 * ==================
 * REST API boundary for Projects.
 *
 * We scope projects under a team:
 * - POST /teams/:teamId/projects
 * - GET  /teams/:teamId/projects
 *
 * All endpoints require JWT.
 */
@Controller()
@UseGuards(JwtAuthGuard)
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  /**
   * POST /teams/:teamId/projects
   * Creates a new project inside a team (member/owner only).
   */
 @Post('teams/:teamId/projects')
create(
  @Param('teamId') teamId: string,
  @Req() req: any,
  @Body() dto: CreateProjectDto,
) {
  return this.projectsService.create(teamId, req.user.userId, dto);
}

@Get('teams/:teamId/projects')
list(@Param('teamId') teamId: string, @Req() req: any) {
  return this.projectsService.listByTeam(teamId, req.user.userId);
}

}
