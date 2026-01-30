import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TeamsModule } from './teams/teams.module';
import { ProjectsModule } from './projects/projects.module';
import { TasksModule } from './tasks/tasks.module';


/**
 * AppModule (Composition Root)
 * ===========================
 * This module wires:
 * - Environment configuration (.env)
 * - Database connection (PostgreSQL via TypeORM)
 * - Feature modules (Auth, Users)
 */
@Module({
  imports: [
    // Loads .env and makes ConfigService available globally
    ConfigModule.forRoot({ isGlobal: true }),

    // Initializes TypeORM and creates the DataSource provider
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        type: 'postgres',
        host: cfg.get<string>('DB_HOST'),
        port: Number(cfg.get<string>('DB_PORT')),
        username: cfg.get<string>('DB_USER'),
        password: cfg.get<string>('DB_PASS'),
        database: cfg.get<string>('DB_NAME'),

        // Model-first approach (entities → tables)
        synchronize: true,

        // Automatically loads entities from all modules
        autoLoadEntities: true,
      }),
    }),

    // Feature modules
    UsersModule,
    AuthModule,
    TeamsModule,
    ProjectsModule,
    TasksModule,
  ],
})
export class AppModule {}
