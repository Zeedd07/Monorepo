import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersModule } from './orders/orders.module';
import { Order } from './orders/entities/order.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 3306,
      username: process.env.DB_USERNAME || 'microservices_user',
      password: process.env.DB_PASSWORD || 'microservices_password',
      database: process.env.DB_DATABASE || 'microservices_db',
      entities: [Order],
      synchronize: true,
      logging: false,
    }),
    OrdersModule,
  ],
})
export class AppModule {}
