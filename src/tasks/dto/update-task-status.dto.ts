import { IsEnum } from 'class-validator';
import { TaskStatus } from '../task-status.enum';

/**
 * UpdateTaskStatusDto
 * ===================
 * Input contract for changing a task's status.
 */
export class UpdateTaskStatusDto {
  @IsEnum(TaskStatus)
  status!: TaskStatus;
}
