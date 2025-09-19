import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('products')
export class Product {
  @ApiProperty({ description: 'Product ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Unique product code' })
  @Column({ unique: true, length: 50 })
  productCode: string;

  @ApiProperty({ description: 'Product name' })
  @Column({ length: 255 })
  productName: string;

  @ApiProperty({ description: 'Product description', required: false })
  @Column({ type: 'text', nullable: true })
  productDescription: string;

  @ApiProperty({ description: 'Product rate/price' })
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  productRate: number;

  @ApiProperty({ description: 'Product image URL', required: false })
  @Column({ length: 500, nullable: true })
  productImage: string;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn()
  updatedAt: Date;
}
