import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from './role.enum';

/**
 * UsersController
 * ===============
 * Handles user-related endpoints.
 * All routes are protected by JWT + Roles guards.
 */
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {

  /**
   * GET /users/me
   * Returns the authenticated user's data.
   */
  @Get('me')
  getProfile(@Req() req: any) {
    return {
      userId: req.user.userId,
      email: req.user.email,
      role: req.user.role,
    };
  }

  /**
   * GET /users/admin
   * Admin-only endpoint example.
   */
  @Get('admin')
  @Roles(Role.ADMIN)
  getAdminData() {
    return { message: 'Admin only content' };
  }
}
