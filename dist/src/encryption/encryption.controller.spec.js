"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const encryption_controller_1 = require("./encryption.controller");
const encryption_service_1 = require("./encryption.service");
describe('EncryptionController', () => {
    let controller;
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [encryption_controller_1.EncryptionController],
            providers: [encryption_service_1.EncryptionService],
        }).compile();
        controller = module.get(encryption_controller_1.EncryptionController);
        service = module.get(encryption_service_1.EncryptionService);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
    describe('encryptData', () => {
        it('should encrypt data successfully', async () => {
            const payload = 'Test message';
            const mockResult = { data1: 'encrypted-aes-key', data2: 'encrypted-payload' };
            jest.spyOn(service, 'encryptData').mockResolvedValue(mockResult);
            const result = await controller.encryptData({ payload });
            expect(result.successful).toBe(true);
            expect(result.error_code).toBeNull();
            expect(result.data).toEqual(mockResult);
            expect(service.encryptData).toHaveBeenCalledWith(payload);
        });
        it('should handle encryption errors', async () => {
            const payload = 'Test message';
            jest.spyOn(service, 'encryptData').mockRejectedValue(new Error('Encryption failed'));
            const result = await controller.encryptData({ payload });
            expect(result.successful).toBe(false);
            expect(result.error_code).toBe('ENCRYPTION_FAILED');
            expect(result.data).toBeNull();
        });
    });
    describe('decryptData', () => {
        it('should decrypt data successfully', async () => {
            const data1 = 'encrypted-aes-key';
            const data2 = 'encrypted-payload';
            const mockResult = { payload: 'Test message' };
            jest.spyOn(service, 'decryptData').mockResolvedValue(mockResult);
            const result = await controller.decryptData({ data1, data2 });
            expect(result.successful).toBe(true);
            expect(result.error_code).toBeNull();
            expect(result.data).toEqual(mockResult);
            expect(service.decryptData).toHaveBeenCalledWith(data1, data2);
        });
        it('should handle decryption errors', async () => {
            const data1 = 'invalid-data1';
            const data2 = 'invalid-data2';
            jest.spyOn(service, 'decryptData').mockRejectedValue(new Error('Decryption failed'));
            const result = await controller.decryptData({ data1, data2 });
            expect(result.successful).toBe(false);
            expect(result.error_code).toBe('DECRYPTION_FAILED');
            expect(result.data).toBeNull();
        });
    });
});
//# sourceMappingURL=encryption.controller.spec.js.map