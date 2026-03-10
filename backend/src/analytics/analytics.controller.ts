import { Body, Controller, Get, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { CreateAnalyticsEntryDto } from './analytics.dto';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get()
  getAll() {
    return this.analyticsService.getAll();
  }

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true }))
  create(@Body() dto: CreateAnalyticsEntryDto) {
    return this.analyticsService.create(dto);
  }

  @Get('summary')
  getSummary() {
    return this.analyticsService.getSummary();
  }
}
