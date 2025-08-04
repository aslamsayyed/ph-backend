import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InterestRepository } from './repositories/interest.repository';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: 'IInterestRepository',
      useClass: InterestRepository
    }
  ],
})
export class AppModule {}
