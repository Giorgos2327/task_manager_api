import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';

/**
 * TasksController
 * ===============
 * REST API endpoints for tasks.
 *
 * We scope tasks under projects:
 * - POST  /projects/:projectId/tasks
 * - GET   /projects/:projectId/tasks
 * - PATCH /projects/:projectId/tasks/:taskId/status
 */
@Controller()
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post('projects/:projectId/tasks')
create(@Param('projectId') projectId: string, @Req() req: any, @Body() dto: CreateTaskDto) {
  return this.tasksService.create(projectId, req.user.userId, dto);
}

@Get('projects/:projectId/tasks')
list(@Param('projectId') projectId: string, @Req() req: any) {
 return this.tasksService.listByProject(projectId, req.user.userId);
}

@Patch('projects/:projectId/tasks/:taskId/status')
updateStatus(
  @Param('projectId') projectId: string,
  @Param('taskId') taskId: string,
  @Req() req: any,
  @Body() dto: UpdateTaskStatusDto,
) {
  return this.tasksService.updateStatus(projectId, taskId, req.user.userId, dto);
}

}
