import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto, UpdateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    // Check if product code already exists
    const existingProduct = await this.productsRepository.findOne({
      where: { productCode: createProductDto.productCode },
    });

    if (existingProduct) {
      throw new ConflictException('Product code already exists');
    }

    const product = this.productsRepository.create(createProductDto);
    return this.productsRepository.save(product);
  }

  async findAll(): Promise<Product[]> {
    return this.productsRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productsRepository.findOne({ where: { id } });
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  async findByCode(productCode: string): Promise<Product> {
    const product = await this.productsRepository.findOne({
      where: { productCode },
    });
    if (!product) {
      throw new NotFoundException(`Product with code ${productCode} not found`);
    }
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(id);
    
    // Check if updating product code and it already exists
    if (updateProductDto.productCode) {
      const existingProduct = await this.productsRepository.findOne({
        where: { productCode: updateProductDto.productCode },
      });
      if (existingProduct && existingProduct.id !== id) {
        throw new ConflictException('Product code already exists');
      }
    }

    Object.assign(product, updateProductDto);
    return this.productsRepository.save(product);
  }

  async remove(id: number): Promise<void> {
    const product = await this.findOne(id);
    await this.productsRepository.remove(product);
  }
}
