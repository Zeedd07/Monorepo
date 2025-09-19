import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { CreateOrderDto, UpdateOrderDto } from './dto/create-order.dto';
// Generate a simple unique ID
function generateOrderId(): string {
  return `ORD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
}

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
  ) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    // Calculate total amount
    const totalAmount = createOrderDto.products.reduce(
      (sum, product) => sum + product.totalPrice,
      0,
    );

    // Generate unique order ID
    const orderId = generateOrderId();

    const order = this.ordersRepository.create({
      ...createOrderDto,
      orderId,
      totalAmount,
    });

    return this.ordersRepository.save(order);
  }

  async findAll(): Promise<Order[]> {
    return this.ordersRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Order> {
    const order = await this.ordersRepository.findOne({ where: { id } });
    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }
    return order;
  }

  async findByOrderId(orderId: string): Promise<Order> {
    const order = await this.ordersRepository.findOne({
      where: { orderId },
    });
    if (!order) {
      throw new NotFoundException(`Order with ID ${orderId} not found`);
    }
    return order;
  }

  async update(id: number, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const order = await this.findOne(id);
    
    // Recalculate total amount if products are updated
    let totalAmount = order.totalAmount;
    if (updateOrderDto.products) {
      totalAmount = updateOrderDto.products.reduce(
        (sum, product) => sum + product.totalPrice,
        0,
      );
    }

    Object.assign(order, updateOrderDto, { totalAmount });
    return this.ordersRepository.save(order);
  }

  async remove(id: number): Promise<void> {
    const order = await this.findOne(id);
    await this.ordersRepository.remove(order);
  }
}
