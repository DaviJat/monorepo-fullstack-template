import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { migrations } from './database/migrations'
import { ItemsModule } from './items/items.module'
import { join } from 'path'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: join(process.cwd(), '../../.env')
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        autoLoadEntities: true,
        // Uses gen_random_uuid(), built into PostgreSQL 13+, so no extension is required
        uuidExtension: 'pgcrypto',
        installExtensions: false,
        // Pending migrations run on startup
        migrations,
        migrationsRun: true
      })
    }),
    ItemsModule
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
