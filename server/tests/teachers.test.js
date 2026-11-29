import { describe, it, expect, vi, beforeEach } from "vitest";
import { PG_ERROR_CODES } from "../src/utils/constants.js";

import request from "supertest";
import app from "../src/app.js";
import {
    findAllTeachers,
    insertTeacher,
} from "../src/repositories/teacherRepository.js";

beforeEach(() => {
    vi.resetAllMocks();
});

vi.mock("../src/repositories/teacherRepository.js");
vi.mock("../src/repositories/classRepository.js");
vi.mock("../src/config/db.js", () => ({
    default: {
        query: vi.fn(),
    },
}));

describe("GET /api/teachers", () => {
    it("should return an empty array when no teachers exist", async () => {
        findAllTeachers.mockResolvedValue([]);

        const response = await request(app).get("/api/teachers");

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            data: [],
        });
    });

    it("should return a list of existing teachers", async () => {
        const teachers = [
            {
                name: "Mary",
                subject: "Mathematics",
                email: "teachermary@gmail.com",
                contactNumber: "68129414",
            },
            {
                name: "John",
                subject: "Science",
                email: "teacherjohn@gmail.com",
                contactNumber: "61234567",
            },
        ];

        findAllTeachers.mockResolvedValue(teachers);

        const response = await request(app).get("/api/teachers");

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            data: teachers,
        });
    });
});

describe("POST /api/teachers", () => {
    it("should successfully create a teacher", async () => {
        const teacher = {
            name: "Mary",
            subject: "Mathematics",
            email: "teachermary@gmail.com",
            contactNumber: "68129414",
        };

        const createdTeacher = {
            id: "1",
            ...teacher,
        };

        insertTeacher.mockResolvedValue(createdTeacher);

        const response = await request(app).post("/api/teachers").send(teacher);

        expect(response.status).toBe(201);
        expect(response.body).toEqual({
            data: createdTeacher,
        });
        expect(insertTeacher).toHaveBeenCalledWith(teacher);
    });

    it("should return 400 when email is invalid", async () => {
        const teacher = {
            name: "Mary",
            subject: "Mathematics",
            email: "invalid-email",
            contactNumber: "68129414",
        };

        const response = await request(app).post("/api/teachers").send(teacher);

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            error: "This email address is invalid.",
        });
        expect(insertTeacher).not.toHaveBeenCalled();
    });

    it("should return 400 when work contact number is invalid", async () => {
        const teacher = {
            name: "Mary",
            subject: "Mathematics",
            email: "mary@gmail.com",
            contactNumber: "98129414",
        };

        const response = await request(app).post("/api/teachers").send(teacher);

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            error: "This work contact number is invalid.",
        });
        expect(insertTeacher).not.toHaveBeenCalled();
    });

    it("should return 400 when subject is invalid", async () => {
        const teacher = {
            name: "Mary",
            subject: "Programming",
            email: "mary@gmail.com",
            contactNumber: "68129414",
        };

        const response = await request(app).post("/api/teachers").send(teacher);

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            error: "Please select a valid subject.",
        });
        expect(insertTeacher).not.toHaveBeenCalled();
    });

    it("should return 409 when teacher email already exists", async () => {
        const teacher = {
            name: "Mary",
            subject: "Mathematics",
            email: "mary@gmail.com",
            contactNumber: "68129414",
        };

        insertTeacher.mockRejectedValue({
            code: PG_ERROR_CODES.UNIQUE_VIOLATION,
        });

        const response = await request(app).post("/api/teachers").send(teacher);

        expect(response.status).toBe(409);
        expect(response.body).toEqual({
            error: "This email address already exists.",
        });
        expect(insertTeacher).toHaveBeenCalledWith(teacher);
    });
});
