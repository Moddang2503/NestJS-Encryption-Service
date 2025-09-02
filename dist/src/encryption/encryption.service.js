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
exports.EncryptionService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
let EncryptionService = class EncryptionService {
    constructor() {
        this.publicKey = `-----BEGIN PUBLIC KEY-----
MIIBITANBgkqhkiG9w0BAQEFAAOCAQ4AMIIBCQKCAQBYfbNJ2nc77bitzXB9sD5e
7cCtkO2EAVVTCNyR1G3nbLWXM+etJamx+W6F9NYoPrY3+TJK/9gntza/mJMLi/Rv
XBXt614vZ+H8R9wj+jDaBSEWJX6pENc11v0Q/TqW+zlOv6lBCqVuNawr0Z5Kjk5h
kMjWSqFL/3h5PnuctigBp4unqtEORsW4NdQz7XYSJpCy+Rh8Y4RVL+9gyUjnjU3I
aPCHzZqgbEuDY8pS/MBTzygfvKQsta2Oa0ZAY7X/EKdGXYz5USHVnKNac8JavF9X
IhCQZElY+THfcwrOrbu2gwi4Gud1RpogqxlOeR6rx0ARC/J5zryYC7kOhu2NetBP
AgMBAAE=
-----END PUBLIC KEY-----`;
        this.privateKey = `-----BEGIN RSA PRIVATE KEY-----
MIIEowIBAAKCAQBYfbNJ2nc77bitzXB9sD5e7cCtkO2EAVVTCNyR1G3nbLWXM+et
Jamx+W6F9NYoPrY3+TJK/9gntza/mJMLi/RvXBXt614vZ+H8R9wj+jDaBSEWJX6p
ENc11v0Q/TqW+zlOv6lBCqVuNawr0Z5Kjk5hkMjWSqFL/3h5PnuctigBp4unqtEO
RsW4NdQz7XYSJpCy+Rh8Y4RVL+9gyUjnjU3IaPCHzZqgbEuDY8pS/MBTzygfvKQs
ta2Oa0ZAY7X/EKdGXYz5USHVnKNac8JavF9XIhCQZElY+THfcwrOrbu2gwi4Gud1
RpogqxlOeR6rx0ARC/J5zryYC7kOhu2NetBPAgMBAAECggEAGEM20kwNHyhZ14WZ
j0ywfTSw/KXdCbGX5HFskKtvCuH6lB+OKSJHed3LGP19boFrUsOHr5qgeJs6bqP1
xVe1SIc2GArNwy+3fYVybYbeuBhp7vmO1eohJ8jvkCXuV5FAMEBKtuOlYidjMoyB
2y1TflrFRkQmH4FHVe700436QCGNrgKZg+svTltuvfXnr21CxYK85C7v/qE6Vk3I
98VipRn2chLRFA0q+ssWdCudbHm1Z8YB4VmMBYpT5t965b8Jk8tXhMtTIsBI2d3t
nlOZNVQoD8JBC9AZ952FzPGCL9fj+oBLJ/kkDH4mQIWCbdGr83S3AIJJyO2KZBWJ
RnE+AQKBgQCuksnY0awvfSVj3U+LY3zy8iUXktYtkidOrCWxh+Kh0rhJq6szjKPy
D3Adokk7nAi9Jb+RAeQNHRIwUgl9fKuB4YuMIt/op8tAhVwoL2Gzvh3Pn8Ma9Lvh
Oe3J/Y4BtWNcyoPyEAG5s42/T250P/VjfOv/R9ha16PMvC5i/84ZTwKBgQCBxBwk
qjynnkhI4is8QSYEHpQsH7TbXNMEhmu51CSlg2TWRcjcDy1qXUjH+7zprvCwkKgK
eL4W0V288WVSfgIOJUCf+NYQGr/wf//cNrSsd8Jtlyty45bUnkpZ5hc70NrG3PW3
+Vh62iDGP3C+k14J7JoYXJzzZKNQNgY7iowZAQKBgQCXSMn3Razr8o3mfzGh3/O2
LjYKucs17sR1nyWDNfkmt4/Q+B4DLEwfR1WnuK2yJMRF9mKO7Y6N9rV+fnmO7+1J
PwZJySc1XcP8BBYbFQScWZNIDHFt+MygoCz7sOnRfTnAfhfePBTis0GRmupjf9HO
B8IUllReVSW0FRg13uzibQKBgB9G2VGtBnmQGPQYLzuSqEsN48DO05SbxvCsRYLA
sySBiuhqYYNI1TVxzn0FG/9m/vRPqXD8sTRmuiU0OausW2p1aCImo9G14NVixJSb
SujW5LHtYbeLS2try5fncWolaNXNpBv3qW/S61tdJxuIAX563JlKmTnA4+wNWWs4
dZQBAoGBAIWykUCIgKFtvuhCz1BznyGp/1CoLwTBWCoQVJHxYDAmdC0JEV4Akkr5
JWrKh34o8dHJaqLVTlzZmlk6j3zXbFLdSUxXYvh4fnj05UWgUfLIBRJi5+8FfyNh
dvF/8XuJr6BccXL7btBoQ5mvzkCLO5769kjYNW3i6L227y5nxD1K
-----END RSA PRIVATE KEY-----`;
    }
    generateAESKey() {
        return (0, crypto_1.randomBytes)(32).toString('hex');
    }
    encryptWithAES(data, key) {
        const iv = (0, crypto_1.randomBytes)(16);
        const keyBuffer = Buffer.from(key, 'hex');
        const cipher = (0, crypto_1.createCipheriv)('aes-256-cbc', keyBuffer, iv);
        let encrypted = cipher.update(data, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        return iv.toString('hex') + ':' + encrypted;
    }
    decryptWithAES(encryptedData, key) {
        const parts = encryptedData.split(':');
        const iv = Buffer.from(parts[0], 'hex');
        const encrypted = parts[1];
        const keyBuffer = Buffer.from(key, 'hex');
        const decipher = (0, crypto_1.createDecipheriv)('aes-256-cbc', keyBuffer, iv);
        let decrypted = decipher.update(encrypted, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        return decrypted;
    }
    encryptWithRSA(data) {
        const { publicEncrypt } = require('crypto');
        return publicEncrypt(this.publicKey, Buffer.from(data)).toString('base64');
    }
    decryptWithRSA(encryptedData) {
        const { privateDecrypt } = require('crypto');
        return privateDecrypt(this.privateKey, Buffer.from(encryptedData, 'base64')).toString('utf8');
    }
    async encryptData(payload) {
        try {
            if (payload.length > 2000) {
                throw new Error('Payload exceeds maximum length of 2000 characters');
            }
            const aesKey = this.generateAESKey();
            const data2 = this.encryptWithAES(payload, aesKey);
            const data1 = this.encryptWithRSA(aesKey);
            return { data1, data2 };
        }
        catch (error) {
            throw new Error(`Encryption failed: ${error.message}`);
        }
    }
    async decryptData(data1, data2) {
        try {
            const aesKey = this.decryptWithRSA(data1);
            const payload = this.decryptWithAES(data2, aesKey);
            return { payload };
        }
        catch (error) {
            throw new Error(`Decryption failed: ${error.message}`);
        }
    }
};
exports.EncryptionService = EncryptionService;
exports.EncryptionService = EncryptionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], EncryptionService);
//# sourceMappingURL=encryption.service.js.map