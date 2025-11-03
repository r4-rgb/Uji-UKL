import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AttendanceService } from './attendance.service';

@Controller('api/attendance')
export class AttendanceController {
    constructor(private attendanceService: AttendanceService) { }

    @Post()
    create(@Body() body) {
        return this.attendanceService.create(body);
    }

    @Get('history/:user_id')
    history(@Param('user_id') user_id: string) {
        return this.attendanceService.history(Number(user_id));
    }

    @Get('summary/:user_id')
    summary(@Param('user_id') user_id: string) {
        return this.attendanceService.summary(Number(user_id));
    }
}
