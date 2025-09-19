import { IsString, IsNotEmpty, IsOptional, IsNumber, IsUrl, Length, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ description: 'Unique product code', example: 'PROD001' })
  @IsString()
  @IsNotEmpty()
  @Length(1, 50)
  productCode: string;

  @ApiProperty({ description: 'Product name', example: 'Laptop' })
  @IsString()
  @IsNotEmpty()
  @Length(1, 255)
  productName: string;

  @ApiProperty({ description: 'Product description', example: 'High-performance laptop', required: false })
  @IsString()
  @IsOptional()
  productDescription?: string;

  @ApiProperty({ description: 'Product rate/price', example: 999.99 })
  @IsNumber()
  @Min(0)
  productRate: number;

  @ApiProperty({ description: 'Product image URL', example: 'https://example.com/image.jpg', required: false })
  @IsUrl()
  @IsOptional()
  productImage?: string;
}

export class UpdateProductDto {
  @ApiProperty({ description: 'Unique product code', example: 'PROD001', required: false })
  @IsString()
  @IsOptional()
  @Length(1, 50)
  productCode?: string;

  @ApiProperty({ description: 'Product name', example: 'Laptop', required: false })
  @IsString()
  @IsOptional()
  @Length(1, 255)
  productName?: string;

  @ApiProperty({ description: 'Product description', example: 'High-performance laptop', required: false })
  @IsString()
  @IsOptional()
  productDescription?: string;

  @ApiProperty({ description: 'Product rate/price', example: 999.99, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  productRate?: number;

  @ApiProperty({ description: 'Product image URL', example: 'https://example.com/image.jpg', required: false })
  @IsUrl()
  @IsOptional()
  productImage?: string;
}
