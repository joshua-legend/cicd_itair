import { Injectable } from '@nestjs/common';
import { CreatePassengerDto } from './dto/create-passenger.dto';
import { UpdatePassengerDto } from './dto/update-passenger.dto';
import { Passenger } from './entities/passenger.entity';

@Injectable()
export class PassengerService {
  passengers: Passenger[] = [
    { name: '이영철', passport: 'ABC123123', membership: '브론즈' },
    { name: '신여진', passport: 'BBB123123', membership: '골드' },
    { name: '박신율', passport: 'YOOL123123', membership: '실버' },
  ];

  create(createPassengerDto: CreatePassengerDto) {
    return 'This action adds a new passenger';
  }

  findAll() {
    return this.passengers;
  }

  findOne(passport: string) {
    const target = this.passengers.find((v) => v.passport == passport);
    return target ?? '고객 없음';
  }

  update(id: number, updatePassengerDto: UpdatePassengerDto) {
    return `This action updates a #${id} passenger`;
  }

  remove(passport: string) {
    const target = this.passengers.find((v) => v.passport == passport);
    if (!target) return '고객 없음';
    this.passengers = this.passengers.filter((v) => v.passport == passport);
    return `${target.name}이 삭제 되었습니다.`;
  }
}
