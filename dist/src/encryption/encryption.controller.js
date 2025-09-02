"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EncryptionController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const encryption_service_1 = require("./encryption.service");
const dto_1 = require("./dto");
let EncryptionController = class EncryptionController {
    constructor(encryptionService) {
        this.encryptionService = encryptionService;
    }
    async encryptData(encryptDto) {
        try {
            const result = await this.encryptionService.encryptData(encryptDto.payload);
            return {
                successful: true,
                error_code: null,
                data: result
            };
        }
        catch (error) {
            return {
                successful: false,
                error_code: 'ENCRYPTION_FAILED',
                data: null
            };
        }
    }
    async decryptData(decryptDto) {
        try {
            const result = await this.encryptionService.decryptData(decryptDto.data1, decryptDto.data2);
            return {
                successful: true,
                error_code: null,
                data: result
            };
        }
        catch (error) {
            return {
                successful: false,
                error_code: 'DECRYPTION_FAILED',
                data: null
            };
        }
    }
};
exports.EncryptionController = EncryptionController;
__decorate([
    (0, common_1.Post)('get-encrypt-data'),
    (0, swagger_1.ApiOperation)({ summary: 'Encrypt data using AES and RSA' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Data successfully encrypted',
        type: (dto_1.ApiResponseDto)
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad Request - Invalid payload',
        type: dto_1.ApiResponseDto
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.EncryptDataDto]),
    __metadata("design:returntype", Promise)
], EncryptionController.prototype, "encryptData", null);
__decorate([
    (0, common_1.Post)('get-decrypt-data'),
    (0, swagger_1.ApiOperation)({ summary: 'Decrypt data using RSA and AES' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Data successfully decrypted',
        type: (dto_1.ApiResponseDto)
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad Request - Invalid encrypted data',
        type: dto_1.ApiResponseDto
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.DecryptDataDto]),
    __metadata("design:returntype", Promise)
], EncryptionController.prototype, "decryptData", null);
exports.EncryptionController = EncryptionController = __decorate([
    (0, swagger_1.ApiTags)('encryption'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [encryption_service_1.EncryptionService])
], EncryptionController);
//# sourceMappingURL=encryption.controller.js.map