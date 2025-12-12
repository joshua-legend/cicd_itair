import { Injectable } from '@nestjs/common';
import { CreateAirplaneDto } from './dto/create-airplane.dto';
import { UpdateAirplaneDto } from './dto/update-airplane.dto';
import { Airplane } from './entities/airplane.entity';

@Injectable()
export class AirplaneService {
  airplanes: Airplane[] = [
    { name: 'IT100', available: 200 },
    { name: 'IT200', available: 200 },
    {
      name: 'IT300',
      available: 300,
      schedule: {
        departure: '인천 공항',
        destination: '후쿠오카',
        departureTime: '07:45',
        departureDate: new Date('2026-01-28'),
      },
    },
  ];

  create(createAirplaneDto: CreateAirplaneDto) {
    return 'This action adds a new airplane';
  }

  findAll() {
    return this.airplanes;
  }

  findOne(name: string) {
    const target = this.airplanes.find((v) => v.name == name);
    return target ?? '비행기 없음';
  }

  update(id: number, updateAirplaneDto: UpdateAirplaneDto) {
    return `This action updates a #${id} airplane`;
  }

  remove(name: string) {
    const target = this.airplanes.find((v) => v.name == name);
    if (!target) return '비행기 없음';
    this.airplanes = this.airplanes.filter((v) => v.name != name);
    return `${target.name} 삭제됨`;
  }
}
