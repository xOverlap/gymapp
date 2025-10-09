import { Repository } from 'typeorm';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(() => {
    service = new UsersService({} as Repository<User>);
  });

  it('should build stats payload with defaults', () => {
    const user = new User();
    user.nutritionGoals = { calories: 2000 };
    const stats = service.buildStatsPayload(user);

    expect(stats.mealsPerDay).toBe(3);
    expect(stats.goals.calories).toBe(2000);
    expect(stats.weight).toBeGreaterThan(0);
  });
});

