import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { AirplaneService } from './airplane.service';
import { CreateAirplaneDto } from './dto/create-airplane.dto';
import { UpdateAirplaneDto } from './dto/update-airplane.dto';

@Controller('airplane')
export class AirplaneController {
  constructor(private readonly airplaneService: AirplaneService) {}

  @Post()
  create(@Body() createAirplaneDto: CreateAirplaneDto) {
    return this.airplaneService.create(createAirplaneDto);
  }

  @Get()
  findAll() {
    return this.airplaneService.findAll();
  }

  @Get(':name')
  findOne(@Param('name') name: string) {
    return this.airplaneService.findOne(name);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateAirplaneDto: UpdateAirplaneDto,
  ) {
    return this.airplaneService.update(+id, updateAirplaneDto);
  }

  @Delete(':name')
  remove(@Param('name') name: string) {
    return this.airplaneService.remove(name);
  }
}
