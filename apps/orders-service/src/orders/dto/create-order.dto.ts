import { IsString, IsNotEmpty, IsArray, IsNumber, IsObject, ValidateNested, Min, Length, IsPhoneNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CustomerDetailsDto {
  @ApiProperty({ description: 'Customer name', example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  @Length(1, 255)
  name: string;

  @ApiProperty({ description: 'Customer phone number', example: '+1234567890' })
  @IsString()
  @IsNotEmpty()
  @Length(1, 20)
  phone: string;
}

export class OrderProductDto {
  @ApiProperty({ description: 'Product code', example: 'PROD001' })
  @IsString()
  @IsNotEmpty()
  productCode: string;

  @ApiProperty({ description: 'Product name', example: 'Laptop' })
  @IsString()
  @IsNotEmpty()
  productName: string;

  @ApiProperty({ description: 'Quantity', example: 2 })
  @IsNumber()
  @Min(1)
  quantity: number;

  @ApiProperty({ description: 'Unit price', example: 999.99 })
  @IsNumber()
  @Min(0)
  unitPrice: number;

  @ApiProperty({ description: 'Total price for this product', example: 1999.98 })
  @IsNumber()
  @Min(0)
  totalPrice: number;
}

export class CreateOrderDto {
  @ApiProperty({ description: 'Customer details' })
  @IsObject()
  @ValidateNested()
  @Type(() => CustomerDetailsDto)
  customerDetails: CustomerDetailsDto;

  @ApiProperty({ description: 'Order products', type: [OrderProductDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderProductDto)
  products: OrderProductDto[];
}

export class UpdateOrderDto {
  @ApiProperty({ description: 'Customer details', required: false })
  @IsObject()
  @ValidateNested()
  @Type(() => CustomerDetailsDto)
  @IsOptional()
  customerDetails?: CustomerDetailsDto;

  @ApiProperty({ description: 'Order products', type: [OrderProductDto], required: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderProductDto)
  @IsOptional()
  products?: OrderProductDto[];
}
