import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './user.entity';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

/**
 * UsersModule
 * ===========
 * User domain module.
 */
@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  controllers: [UsersController], // 🔴 REQUIRED
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
