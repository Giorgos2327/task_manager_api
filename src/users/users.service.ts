import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { UserEntity } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepo: Repository<UserEntity>,
  ) {}

  findByEmail(email: string): Promise<UserEntity | null> {
  return this.usersRepo.findOne({
    where: { email: email.trim().toLowerCase() },
  });
}


  /**
   * Fetch multiple users by IDs (used to enrich membership responses).
   */
  findManyByIds(ids: string[]): Promise<UserEntity[]> {
  if (ids.length === 0) return Promise.resolve([]);
  return this.usersRepo.find({ where: { id: In(ids) } });
}


  create(user: Partial<UserEntity>): Promise<UserEntity> {
    const entity = this.usersRepo.create(user);
    return this.usersRepo.save(entity);
  }
}
