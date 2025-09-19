import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ description: 'API Key for authentication', example: 'admin-api-key' })
  apiKey: string;
}

export class AuthResponse {
  @ApiProperty({ description: 'JWT access token' })
  access_token: string;
}

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  // Simple API key authentication
  private readonly validApiKeys = [
    'admin-api-key',
    'user-api-key',
    'readonly-api-key'
  ];

  async validateApiKey(apiKey: string): Promise<boolean> {
    return this.validApiKeys.includes(apiKey);
  }

  async login(loginDto: LoginDto): Promise<AuthResponse> {
    const isValid = await this.validateApiKey(loginDto.apiKey);
    
    if (!isValid) {
      throw new UnauthorizedException('Invalid API key');
    }

    const payload = { 
      apiKey: loginDto.apiKey, 
      sub: 'user',
      role: this.getRoleFromApiKey(loginDto.apiKey)
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  private getRoleFromApiKey(apiKey: string): string {
    switch (apiKey) {
      case 'admin-api-key':
        return 'admin';
      case 'user-api-key':
        return 'user';
      case 'readonly-api-key':
        return 'readonly';
      default:
        return 'user';
    }
  }
}
