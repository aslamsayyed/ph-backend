import { Interest } from '../model/interest.model';

export interface IInterestRepository {
  save(interest: Interest): void;
  findByUserId(userId: string): Interest | null;
  update(interest: Interest): void;
  delete(userId: string): void;
}