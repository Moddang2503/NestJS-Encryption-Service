import { Test, TestingModule } from '@nestjs/testing';
import { EncryptionService } from './encryption.service';

describe('EncryptionService', () => {
  let service: EncryptionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EncryptionService],
    }).compile();

    service = module.get<EncryptionService>(EncryptionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should generate AES key', () => {
    const key = service.generateAESKey();
    expect(key).toBeDefined();
    expect(typeof key).toBe('string');
    expect(key.length).toBe(64); 
  });

  it('should encrypt and decrypt with AES', () => {
    const data = 'Hello, World!';
    const key = service.generateAESKey();
    
    const encrypted = service.encryptWithAES(data, key);
    expect(encrypted).toBeDefined();
    expect(encrypted).not.toBe(data);
    
    const decrypted = service.decryptWithAES(encrypted, key);
    expect(decrypted).toBe(data);
  });

  it('should encrypt and decrypt with RSA', () => {
    const data = 'Test RSA message';
    
    const encrypted = service.encryptWithRSA(data);
    expect(encrypted).toBeDefined();
    expect(encrypted).not.toBe(data);
    
    const decrypted = service.decryptWithRSA(encrypted);
    expect(decrypted).toBe(data);
  });

  it('should encrypt and decrypt data end-to-end', async () => {
    const payload = 'This is a test message for encryption!';
    
    const encrypted = await service.encryptData(payload);
    expect(encrypted).toBeDefined();
    expect(encrypted.data1).toBeDefined();
    expect(encrypted.data2).toBeDefined();
    
    const decrypted = await service.decryptData(encrypted.data1, encrypted.data2);
    expect(decrypted.payload).toBe(payload);
  });

  it('should reject payload exceeding 2000 characters', async () => {
    const longPayload = 'a'.repeat(2001);
    
    await expect(service.encryptData(longPayload)).rejects.toThrow('Payload exceeds maximum length of 2000 characters');
  });

  it('should handle encryption errors gracefully', async () => {
    await expect(service.decryptData('invalid-data1', 'invalid-data2')).rejects.toThrow('Decryption failed');
  });
});
