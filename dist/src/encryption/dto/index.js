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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiResponseDto = exports.DecryptResponseData = exports.DecryptDataDto = exports.EncryptResponseData = exports.EncryptDataDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class EncryptDataDto {
}
exports.EncryptDataDto = EncryptDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The data payload to encrypt',
        example: 'Hello, Primo World!',
        maxLength: 2000
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], EncryptDataDto.prototype, "payload", void 0);
class EncryptResponseData {
}
exports.EncryptResponseData = EncryptResponseData;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'RSA encrypted AES key',
        example: 'base64-encoded-encrypted-aes-key'
    }),
    __metadata("design:type", String)
], EncryptResponseData.prototype, "data1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'AES encrypted payload',
        example: 'iv:encrypted-payload-in-hex'
    }),
    __metadata("design:type", String)
], EncryptResponseData.prototype, "data2", void 0);
class DecryptDataDto {
}
exports.DecryptDataDto = DecryptDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'RSA encrypted AES key',
        example: 'base64-encoded-encrypted-aes-key'
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DecryptDataDto.prototype, "data1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'AES encrypted payload',
        example: 'iv:encrypted-payload-in-hex'
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DecryptDataDto.prototype, "data2", void 0);
class DecryptResponseData {
}
exports.DecryptResponseData = DecryptResponseData;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The decrypted payload',
        example: 'Hello, Primo World!'
    }),
    __metadata("design:type", String)
], DecryptResponseData.prototype, "payload", void 0);
class ApiResponseDto {
}
exports.ApiResponseDto = ApiResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the operation was successful' }),
    __metadata("design:type", Boolean)
], ApiResponseDto.prototype, "successful", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Error code if operation failed', nullable: true }),
    __metadata("design:type", String)
], ApiResponseDto.prototype, "error_code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Response data', nullable: true }),
    __metadata("design:type", Object)
], ApiResponseDto.prototype, "data", void 0);
//# sourceMappingURL=index.js.map