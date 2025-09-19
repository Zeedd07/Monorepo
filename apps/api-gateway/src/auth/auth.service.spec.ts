import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtService } from '@nestjs/jwt';

describe('AuthService', () => {
  let service: AuthService;
  let controller: AuthController;
  let jwtService: JwtService;

  const mockJwtService = {
    sign: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        AuthService,
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    controller = module.get<AuthController>(AuthController);
    jwtService = module.get<JwtService>(JwtService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(controller).toBeDefined();
  });

  describe('validateApiKey', () => {
    it('should validate correct API key', async () => {
      const result = await service.validateApiKey('admin-api-key');
      expect(result).toBe(true);
    });

    it('should reject invalid API key', async () => {
      const result = await service.validateApiKey('invalid-key');
      expect(result).toBe(false);
    });
  });

  describe('login', () => {
    it('should login with valid API key', async () => {
      const loginDto = { apiKey: 'admin-api-key' };
      const expectedToken = 'jwt-token';

      mockJwtService.sign.mockReturnValue(expectedToken);

      const result = await service.login(loginDto);
      expect(result).toEqual({ access_token: expectedToken });
    });

    it('should throw UnauthorizedException for invalid API key', async () => {
      const loginDto = { apiKey: 'invalid-key' };

      await expect(service.login(loginDto)).rejects.toThrow('Invalid API key');
    });
  });
});
