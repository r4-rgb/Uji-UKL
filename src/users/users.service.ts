import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async create(data: { name: string; email: string; password: string; role: string }) {
        const hashed = await bcrypt.hash(data.password, 10);
        const user = await this.prisma.user.create({
            data: { ...data, password: hashed },
        });
        return { message: 'User berhasil ditambahkan', data: user };
    }

    async update(id: number, data: any) {
        const user = await this.prisma.user.update({ where: { id }, data });
        return { message: 'Data user berhasil diubah', data: user };
    }

    async findOne(id: number) {
        const user = await this.prisma.user.findUnique({ where: { id } });
        return user;
    }
}
