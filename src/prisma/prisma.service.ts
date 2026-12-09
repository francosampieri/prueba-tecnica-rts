import "dotenv/config";
import { Injectable, OnModuleInit, OnModuleDestroy } from "@nestjs/common";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

@Injectable()
export class PrismaService 
    extends PrismaClient
    implements OnModuleInit, OnModuleDestroy {

    constructor() {
        const adapter = new PrismaPg({
            connectionString: process.env.DATABASE_URL!
        });

        super({ adapter, omit: {
            usuario: {
                passwordHash: true
            }
        } });
    }

    async onModuleInit() {  //hook de inicio de app
        await this.$connect();
    }

    async onModuleDestroy() {  //hook de cierre de app
        await this.$disconnect();
    }
}