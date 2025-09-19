import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ProductsService {
  private readonly productsServiceUrl = process.env.PRODUCTS_SERVICE_URL || 'http://localhost:3001';

  constructor(private readonly httpService: HttpService) {}

  async findAll() {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.productsServiceUrl}/products`)
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        'Products service unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  async findOne(id: number) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.productsServiceUrl}/products/${id}`)
      );
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
      }
      throw new HttpException(
        'Products service unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  async findByCode(code: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.productsServiceUrl}/products/code/${code}`)
      );
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
      }
      throw new HttpException(
        'Products service unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  async create(createProductDto: any) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(`${this.productsServiceUrl}/products`, createProductDto)
      );
      return response.data;
    } catch (error) {
      if (error.response?.status === 409) {
        throw new HttpException('Product code already exists', HttpStatus.CONFLICT);
      }
      throw new HttpException(
        'Products service unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  async update(id: number, updateProductDto: any) {
    try {
      const response = await firstValueFrom(
        this.httpService.patch(`${this.productsServiceUrl}/products/${id}`, updateProductDto)
      );
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
      }
      if (error.response?.status === 409) {
        throw new HttpException('Product code already exists', HttpStatus.CONFLICT);
      }
      throw new HttpException(
        'Products service unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  async remove(id: number) {
    try {
      await firstValueFrom(
        this.httpService.delete(`${this.productsServiceUrl}/products/${id}`)
      );
    } catch (error) {
      if (error.response?.status === 404) {
        throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
      }
      throw new HttpException(
        'Products service unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }
}
