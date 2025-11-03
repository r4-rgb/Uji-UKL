import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // membuatnya bisa diakses di semua module tanpa perlu import manual
@Module({
    providers: [PrismaService],
    exports: [PrismaService],
})
export class PrismaModule { }
