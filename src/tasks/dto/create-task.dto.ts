import { IsNotEmpty, IsOptional, IsUUID } from 'class-validator';

/**
 * CreateTaskDto
 * =============
 * Input contract for creating a new task in a project.
 */
export class CreateTaskDto {
  @IsNotEmpty()
  title!: string;

  @IsOptional()
  description?: string;

  /**
   * Optional assignment at creation time.
   * If provided, must be a UUID.
   */
  @IsOptional()
  @IsUUID()
  assigneeId?: string;
}
