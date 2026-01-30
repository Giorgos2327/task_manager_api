import { IsNotEmpty, IsOptional } from 'class-validator';

/**
 * CreateTeamDto
 * =============
 * Input contract for creating a new team.
 * Validation is handled automatically via ValidationPipe.
 */
export class CreateTeamDto {
  @IsNotEmpty()
  name!: string;

  @IsOptional()
  description?: string;
}
