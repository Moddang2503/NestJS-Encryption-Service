"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const common_1 = require("@nestjs/common");
const request = require("supertest");
const app_module_1 = require("./../src/app.module");
describe("EncryptionController (e2e)", () => {
    let app;
    beforeEach(async () => {
        const moduleFixture = await testing_1.Test.createTestingModule({
            imports: [app_module_1.AppModule],
        }).compile();
        app = moduleFixture.createNestApplication();
        app.useGlobalPipes(new common_1.ValidationPipe());
        await app.init();
    });
    afterEach(async () => {
        await app.close();
    });
    describe("/get-encrypt-data (POST)", () => {
        it("should encrypt data successfully", () => {
            return request(app.getHttpServer())
                .post("/get-encrypt-data")
                .send({ payload: "Hello, Primo World!" })
                .expect(201)
                .expect((res) => {
                expect(res.body.successful).toBe(true);
                expect(res.body.error_code).toBeNull();
                expect(res.body.data).toHaveProperty("data1");
                expect(res.body.data).toHaveProperty("data2");
                expect(typeof res.body.data.data1).toBe("string");
                expect(typeof res.body.data.data2).toBe("string");
            });
        });
        it("should reject payload exceeding 2000 characters", () => {
            const longPayload = "a".repeat(2001);
            return request(app.getHttpServer())
                .post("/get-encrypt-data")
                .send({ payload: longPayload })
                .expect(400);
        });
        it("should reject empty payload", () => {
            return request(app.getHttpServer())
                .post("/get-encrypt-data")
                .send({})
                .expect(400);
        });
        it("should reject invalid payload type", () => {
            return request(app.getHttpServer())
                .post("/get-encrypt-data")
                .send({ payload: 123 })
                .expect(400);
        });
    });
    describe("/get-decrypt-data (POST)", () => {
        let encryptedData;
        beforeEach(async () => {
            const response = await request(app.getHttpServer())
                .post("/get-encrypt-data")
                .send({ payload: "Test message for decryption" });
            encryptedData = response.body.data;
        });
        it("should decrypt data successfully", () => {
            return request(app.getHttpServer())
                .post("/get-decrypt-data")
                .send({
                data1: encryptedData.data1,
                data2: encryptedData.data2,
            })
                .expect(201)
                .expect((res) => {
                expect(res.body.successful).toBe(true);
                expect(res.body.error_code).toBeNull();
                expect(res.body.data).toHaveProperty("payload");
                expect(res.body.data.payload).toBe("Test message for decryption");
            });
        });
        it("should reject invalid data1", () => {
            return request(app.getHttpServer())
                .post("/get-decrypt-data")
                .send({
                data1: "invalid_data1",
                data2: encryptedData.data2,
            })
                .expect(201)
                .expect((res) => {
                expect(res.body.successful).toBe(false);
                expect(res.body.error_code).toBe("DECRYPTION_FAILED");
                expect(res.body.data).toBeNull();
            });
        });
        it("should reject invalid data2", () => {
            return request(app.getHttpServer())
                .post("/get-decrypt-data")
                .send({
                data1: encryptedData.data1,
                data2: "invalid_data2",
            })
                .expect(201)
                .expect((res) => {
                expect(res.body.successful).toBe(false);
                expect(res.body.error_code).toBe("DECRYPTION_FAILED");
                expect(res.body.data).toBeNull();
            });
        });
        it("should reject missing data1", () => {
            return request(app.getHttpServer())
                .post("/get-decrypt-data")
                .send({ data2: encryptedData.data2 })
                .expect(400);
        });
        it("should reject missing data2", () => {
            return request(app.getHttpServer())
                .post("/get-decrypt-data")
                .send({ data1: encryptedData.data1 })
                .expect(400);
        });
    });
    describe("Full encryption/decryption cycle", () => {
        const testCases = [
            "Simple message",
            "Message with special characters: !@#$%^&*()",
            "Multi-line\nmessage\nwith\nbreaks",
            "Unicode characters: こんにちは",
            "Numbers and symbols: 12345 + 67890 = ?",
            "Single character: A",
            "a".repeat(2000),
        ];
        testCases.forEach((testCase, index) => {
            it(`should maintain data integrity for test case ${index + 1}`, async () => {
                const encryptResponse = await request(app.getHttpServer())
                    .post("/get-encrypt-data")
                    .send({ payload: testCase });
                expect(encryptResponse.body.successful).toBe(true);
                const { data1, data2 } = encryptResponse.body.data;
                const decryptResponse = await request(app.getHttpServer())
                    .post("/get-decrypt-data")
                    .send({ data1, data2 });
                expect(decryptResponse.body.successful).toBe(true);
                expect(decryptResponse.body.data.payload).toBe(testCase);
            });
        });
    });
});
//# sourceMappingURL=app.e2e-spec.js.map