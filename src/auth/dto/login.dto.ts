import { IsEmail, IsNotEmpty } from 'class-validator';

/**
 * LoginDto
 * ========
 * Input contract for authentication.
 */
export class LoginDto {
  @IsEmail()
  email!: string;

  @IsNotEmpty()
  password!: string;
}
