export declare class EncryptDataDto {
    payload: string;
}
export declare class EncryptResponseData {
    data1: string;
    data2: string;
}
export declare class DecryptDataDto {
    data1: string;
    data2: string;
}
export declare class DecryptResponseData {
    payload: string;
}
export declare class ApiResponseDto<T = any> {
    successful: boolean;
    error_code: string | null;
    data: T | null;
}
