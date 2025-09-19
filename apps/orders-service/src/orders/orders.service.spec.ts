import { Test, TestingModule } from '@nestjs/testing';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';

describe('OrdersService', () => {
  let service: OrdersService;
  let controller: OrdersController;

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [
        OrdersService,
        {
          provide: getRepositoryToken(Order),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
    controller = module.get<OrdersController>(OrdersController);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create an order', async () => {
      const createOrderDto = {
        customerDetails: {
          name: 'John Doe',
          phone: '+1234567890',
        },
        products: [
          {
            productCode: 'PROD001',
            productName: 'Laptop',
            quantity: 1,
            unitPrice: 999.99,
            totalPrice: 999.99,
          },
        ],
      };

      const expectedOrder = {
        id: 1,
        orderId: 'ORD-TEST123',
        ...createOrderDto,
        totalAmount: 999.99,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockRepository.create.mockReturnValue(expectedOrder);
      mockRepository.save.mockResolvedValue(expectedOrder);

      const result = await service.create(createOrderDto);
      expect(result).toEqual(expectedOrder);
    });
  });

  describe('findAll', () => {
    it('should return an array of orders', async () => {
      const expectedOrders = [
        {
          id: 1,
          orderId: 'ORD-TEST123',
          customerDetails: {
            name: 'John Doe',
            phone: '+1234567890',
          },
          products: [
            {
              productCode: 'PROD001',
              productName: 'Laptop',
              quantity: 1,
              unitPrice: 999.99,
              totalPrice: 999.99,
            },
          ],
          totalAmount: 999.99,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      mockRepository.find.mockResolvedValue(expectedOrders);

      const result = await service.findAll();
      expect(result).toEqual(expectedOrders);
    });
  });
});
