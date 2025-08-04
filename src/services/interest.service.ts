import { Injectable, Inject } from '@nestjs/common';
import { Interest } from '../model/interest.model';
import { IInterestRepository } from '../repositories/interest.repository.interface';

@Injectable()
export class InterestService {
  constructor(
    @Inject('IInterestRepository')
    private readonly interestRepository: IInterestRepository
  ) {}

  saveUserInterests(userId: string, interests: string[]): void {
    const interest: Interest = {
      userId,
      interests
    };
    this.interestRepository.save(interest);
  }

  getUserInterests(userId: string): string[] {
    const interest = this.interestRepository.findByUserId(userId);
    return interest?.interests || [];
  }

  updateUserInterests(userId: string, interests: string[]): void {
    const interest: Interest = {
      userId,
      interests
    };
    this.interestRepository.update(interest);
  }

  deleteUserInterests(userId: string): void {
    this.interestRepository.delete(userId);
  }
}