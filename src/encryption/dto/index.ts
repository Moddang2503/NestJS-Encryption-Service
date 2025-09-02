import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class EncryptDataDto {
  @ApiProperty({ 
    description: 'The data payload to encrypt',
    example: 'Hello, Primo World!',
    maxLength: 2000
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  payload: string;
}

export class EncryptResponseData {
  @ApiProperty({ 
    description: 'RSA encrypted AES key',
    example: 'base64-encoded-encrypted-aes-key'
  })
  data1: string;

  @ApiProperty({ 
    description: 'AES encrypted payload',
    example: 'iv:encrypted-payload-in-hex'
  })
  data2: string;
}

export class DecryptDataDto {
  @ApiProperty({ 
    description: 'RSA encrypted AES key',
    example: 'base64-encoded-encrypted-aes-key'
  })
  @IsString()
  @IsNotEmpty()
  data1: string;

  @ApiProperty({ 
    description: 'AES encrypted payload',
    example: 'iv:encrypted-payload-in-hex'
  })
  @IsString()
  @IsNotEmpty()
  data2: string;
}

export class DecryptResponseData {
  @ApiProperty({ 
    description: 'The decrypted payload',
    example: 'Hello, Primo World!'
  })
  payload: string;
}

export class ApiResponseDto<T = any> {
  @ApiProperty({ description: 'Whether the operation was successful' })
  successful: boolean;

  @ApiProperty({ description: 'Error code if operation failed', nullable: true })
  error_code: string | null;

  @ApiProperty({ description: 'Response data', nullable: true })
  data: T | null;
}
