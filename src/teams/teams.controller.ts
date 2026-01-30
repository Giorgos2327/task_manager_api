import { Body, Controller, Delete, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateTeamDto } from './dto/create-team.dto';
import { AddTeamMemberDto } from './dto/add-team-member.dto';
import { TeamsService } from './teams.service';

/**
 * TeamsController
 * ===============
 * REST API boundary for the Teams module.
 *
 * All endpoints require JWT authentication.
 * Authorization rules (owner-only actions) are enforced in the service layer.
 */
@Controller('teams')
@UseGuards(JwtAuthGuard)
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) {}

  @Post()
  create(@Req() req: any, @Body() dto: CreateTeamDto) {
    return this.teamsService.createTeam(req.user.userId, dto);
  }

  @Get('my')
  myTeams(@Req() req: any) {
    return this.teamsService.getMyTeams(req.user.userId);
  }

  /**
   * POST /teams/:teamId/members
   * Adds a member to the team (owner-only).
   */
  @Post(':teamId/members')
  addMember(@Param('teamId') teamId: string, @Req() req: any, @Body() dto: AddTeamMemberDto) {
    return this.teamsService.addMember(teamId, req.user.userId, dto);
  }

  /**
   * GET /teams/:teamId/members
   * Lists team members (owner-only for now).
   */
  @Get(':teamId/members')
  listMembers(@Param('teamId') teamId: string, @Req() req: any) {
    return this.teamsService.listMembers(teamId, req.user.userId);
  }

  /**
   * DELETE /teams/:teamId/members/:userId
   * Removes a member from the team (owner-only).
   */
  @Delete(':teamId/members/:userId')
  removeMember(@Param('teamId') teamId: string, @Param('userId') userId: string, @Req() req: any) {
    return this.teamsService.removeMember(teamId, userId, req.user.userId);
  }
}
