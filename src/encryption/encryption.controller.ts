import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EncryptionService } from './encryption.service';
import {
  EncryptDataDto,
  DecryptDataDto,
  ApiResponseDto,
  EncryptResponseData,
  DecryptResponseData
} from './dto';

@ApiTags('encryption')
@Controller()
export class EncryptionController {
  constructor(private readonly encryptionService: EncryptionService) {}

  @Post('get-encrypt-data')
  @ApiOperation({ summary: 'Encrypt data using AES and RSA' })
  @ApiResponse({
    status: 200,
    description: 'Data successfully encrypted',
    type: ApiResponseDto<EncryptResponseData>
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - Invalid payload',
    type: ApiResponseDto
  })
  async encryptData(@Body() encryptDto: EncryptDataDto): Promise<ApiResponseDto<EncryptResponseData>> {
    try {
      const result = await this.encryptionService.encryptData(encryptDto.payload);
      
      return {
        successful: true,
        error_code: null,
        data: result
      };
    } catch (error) {
      return {
        successful: false,
        error_code: 'ENCRYPTION_FAILED',
        data: null
      };
    }
  }

  @Post('get-decrypt-data')
  @ApiOperation({ summary: 'Decrypt data using RSA and AES' })
  @ApiResponse({
    status: 200,
    description: 'Data successfully decrypted',
    type: ApiResponseDto<DecryptResponseData>
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - Invalid encrypted data',
    type: ApiResponseDto
  })
  async decryptData(@Body() decryptDto: DecryptDataDto): Promise<ApiResponseDto<DecryptResponseData>> {
    try {
      const result = await this.encryptionService.decryptData(decryptDto.data1, decryptDto.data2);
      
      return {
        successful: true,
        error_code: null,
        data: result
      };
    } catch (error) {
      return {
        successful: false,
        error_code: 'DECRYPTION_FAILED',
        data: null
      };
    }
  }
}
