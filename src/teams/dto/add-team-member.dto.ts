import { IsEmail, IsIn, IsNotEmpty, IsOptional } from 'class-validator';

/**
 * AddTeamMemberDto
 * ================
 * User-friendly request contract:
 * - client sends email
 * - backend resolves email -> userId (UUID)
 */
export class AddTeamMemberDto {
  @IsEmail()
  email!: string;

  @IsOptional()
  @IsNotEmpty()
  @IsIn(['MEMBER', 'MANAGER'])
  roleInTeam?: 'MEMBER' | 'MANAGER';
}
