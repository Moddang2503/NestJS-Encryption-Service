import { EncryptionService } from './encryption.service';
import { EncryptDataDto, DecryptDataDto, ApiResponseDto, EncryptResponseData, DecryptResponseData } from './dto';
export declare class EncryptionController {
    private readonly encryptionService;
    constructor(encryptionService: EncryptionService);
    encryptData(encryptDto: EncryptDataDto): Promise<ApiResponseDto<EncryptResponseData>>;
    decryptData(decryptDto: DecryptDataDto): Promise<ApiResponseDto<DecryptResponseData>>;
}
