export declare class EncryptionService {
    private publicKey;
    private privateKey;
    constructor();
    generateAESKey(): string;
    encryptWithAES(data: string, key: string): string;
    decryptWithAES(encryptedData: string, key: string): string;
    encryptWithRSA(data: string): string;
    decryptWithRSA(encryptedData: string): string;
    encryptData(payload: string): Promise<{
        data1: string;
        data2: string;
    }>;
    decryptData(data1: string, data2: string): Promise<{
        payload: string;
    }>;
}
