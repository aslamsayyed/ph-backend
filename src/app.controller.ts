import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { InterestService } from './services/interest.service';

@Controller('interests')
export class AppController {
  constructor(private readonly interestService: InterestService) {}

  @Get(':userId')
  getUserInterests(@Param('userId') userId: string) {
    return this.interestService.getUserInterests(userId);
  }

  @Post(':userId')
  saveUserInterests(
    @Param('userId') userId: string,
    @Body() data: { interests: string[] }
  ) {
    this.interestService.saveUserInterests(userId, data.interests);
    return { success: true };
  }

  @Put(':userId')
  updateUserInterests(
    @Param('userId') userId: string,
    @Body() data: { interests: string[] }
  ) {
    this.interestService.updateUserInterests(userId, data.interests);
    return { success: true };
  }

  @Delete(':userId')
  deleteUserInterests(@Param('userId') userId: string) {
    this.interestService.deleteUserInterests(userId);
    return { success: true };
  }
}
