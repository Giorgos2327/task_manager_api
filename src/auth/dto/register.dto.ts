import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

/**
 * RegisterDto
 * ===========
 * Defines the contract for user registration requests.
 * DTOs are used to:
 *  - validate input
 *  - decouple API layer from domain layer
 */
export class RegisterDto {
  @IsNotEmpty()
  fullName!: string;

  @IsEmail()
  email!: string;

  @MinLength(6)
  password!: string;
}
