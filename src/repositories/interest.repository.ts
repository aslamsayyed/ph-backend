import { Injectable } from '@nestjs/common';
import { Interest } from '../model/interest.model';
import { IInterestRepository } from './interest.repository.interface';

@Injectable()
export class InterestRepository implements IInterestRepository {
  private readonly STORAGE_KEY = 'user_interests';

  private getStorage(): Record<string, string[]> {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  }

  private setStorage(data: Record<string, string[]>): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  }

  save(interest: Interest): void {
    const storage = this.getStorage();
    storage[interest.userId] = interest.interests;
    this.setStorage(storage);
  }

  findByUserId(userId: string): Interest | null {
    const storage = this.getStorage();
    const interests = storage[userId];
    
    if (!interests) {
      return null;
    }

    return {
      userId,
      interests
    };
  }

  update(interest: Interest): void {
    this.save(interest);
  }

  delete(userId: string): void {
    const storage = this.getStorage();
    delete storage[userId];
    this.setStorage(storage);
  }
}