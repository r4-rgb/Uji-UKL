import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AttendanceService {
    constructor(private prisma: PrismaService) { }

    async create(data: { user_id: number; status: string }) {
        const attendance = await this.prisma.attendance.create({
            data: {
                userId: data.user_id,
                status: data.status,
            },
        });
        return { message: 'Presensi berhasil dicatat', data: attendance };
    }

    async history(user_id: number) {
        const history = await this.prisma.attendance.findMany({ where: { userId: user_id } });
        return { user_id, history };
    }

    async summary(user_id: number) {
        const records = await this.prisma.attendance.findMany({ where: { userId: user_id } });
        const count = { hadir: 0, izin: 0, alpha: 0 };
        for (const r of records) count[r.status]++;

        const total = records.length;
        const persentase = total ? ((count.hadir / total) * 100).toFixed(0) + '%' : '0%';
        return { user_id, summary: count, persentase };
    }
}
