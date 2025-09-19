import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class OrdersService {
  private readonly ordersServiceUrl = process.env.ORDERS_SERVICE_URL || 'http://localhost:3002';

  constructor(private readonly httpService: HttpService) {}

  async findAll() {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.ordersServiceUrl}/orders`)
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        'Orders service unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  async findOne(id: number) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.ordersServiceUrl}/orders/${id}`)
      );
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new HttpException('Order not found', HttpStatus.NOT_FOUND);
      }
      throw new HttpException(
        'Orders service unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  async findByOrderId(orderId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.ordersServiceUrl}/orders/order-id/${orderId}`)
      );
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new HttpException('Order not found', HttpStatus.NOT_FOUND);
      }
      throw new HttpException(
        'Orders service unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  async create(createOrderDto: any) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(`${this.ordersServiceUrl}/orders`, createOrderDto)
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        'Orders service unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  async update(id: number, updateOrderDto: any) {
    try {
      const response = await firstValueFrom(
        this.httpService.patch(`${this.ordersServiceUrl}/orders/${id}`, updateOrderDto)
      );
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new HttpException('Order not found', HttpStatus.NOT_FOUND);
      }
      throw new HttpException(
        'Orders service unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  async remove(id: number) {
    try {
      await firstValueFrom(
        this.httpService.delete(`${this.ordersServiceUrl}/orders/${id}`)
      );
    } catch (error) {
      if (error.response?.status === 404) {
        throw new HttpException('Order not found', HttpStatus.NOT_FOUND);
      }
      throw new HttpException(
        'Orders service unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }
}
