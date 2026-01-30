import { IsNotEmpty, IsOptional } from 'class-validator';

/**
 * CreateProjectDto
 * ================
 * Input contract for creating a project.
 * Validation ensures API boundary is clean.
 */
export class CreateProjectDto {
  @IsNotEmpty()
  title!: string;

  @IsOptional()
  description?: string;
}
