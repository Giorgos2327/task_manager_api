import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * JwtAuthGuard
 * ============
 * Protects routes using JWT authentication.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
