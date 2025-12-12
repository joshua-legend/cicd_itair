import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AirplaneModule } from './airplane/airplane.module';
import { PassengerModule } from './passenger/passenger.module';

@Module({
  imports: [AirplaneModule, PassengerModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
