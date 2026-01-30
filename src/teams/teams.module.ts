import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TeamsController } from './teams.controller';
import { TeamsService } from './teams.service';
import { TeamEntity } from './team.entity';
import { TeamMemberEntity } from './team-member.entity';
import { UsersModule } from '../users/users.module';



/**
 * TeamsModule
 * ===========
 * Encapsulates Team domain logic:
 * - Entity (TeamEntity)
 * - Service (TeamsService)
 * - Controller (TeamsController)
 */
@Module({
  imports: [TypeOrmModule.forFeature([TeamEntity,TeamMemberEntity]),UsersModule,],
  controllers: [TeamsController],
  providers: [TeamsService],
  exports: [TeamsService],
})
export class TeamsModule {}
