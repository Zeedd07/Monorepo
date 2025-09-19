import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

export interface CustomerDetails {
  name: string;
  phone: string;
}

export interface OrderProduct {
  productCode: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

@Entity('orders')
export class Order {
  @ApiProperty({ description: 'Order ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Unique order identifier' })
  @Column({ unique: true, length: 50 })
  orderId: string;

  @ApiProperty({ description: 'Customer details (name and phone)' })
  @Column({ type: 'json' })
  customerDetails: CustomerDetails;

  @ApiProperty({ description: 'Order products with quantities and prices' })
  @Column({ type: 'json' })
  products: OrderProduct[];

  @ApiProperty({ description: 'Total order amount' })
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalAmount: number;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn()
  updatedAt: Date;
}
