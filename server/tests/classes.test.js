import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";

import app from "../src/app.js";
import {
    findAllClasses,
    insertClass,
} from "../src/repositories/classRepository.js";
import { findTeacherByEmail } from "../src/repositories/teacherRepository.js";
import { PG_ERROR_CODES } from "../src/utils/constants.js";

vi.mock("../src/repositories/teacherRepository.js");
vi.mock("../src/repositories/classRepository.js");
vi.mock("../src/config/db.js", () => ({
    default: {
        query: vi.fn(),
    },
}));

beforeEach(() => {
    vi.resetAllMocks();
});

describe("GET /api/classes", () => {
    it("should return an empty array when no classes exist", async () => {
        findAllClasses.mockResolvedValue([]);

        const response = await request(app).get("/api/classes");

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            data: [],
        });
    });

    it("should return a list of existing classes", async () => {
        const classes = [
            {
                level: "Primary 1",
                name: "Class 1A",
                teacherName: "Mary",
            },
            {
                level: "Primary 2",
                name: "Class 2A",
                teacherName: "John",
            },
        ];

        findAllClasses.mockResolvedValue(classes);

        const response = await request(app).get("/api/classes");

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            data: [
                {
                    level: "Primary 1",
                    name: "Class 1A",
                    formTeacher: {
                        name: "Mary",
                    },
                },
                {
                    level: "Primary 2",
                    name: "Class 2A",
                    formTeacher: {
                        name: "John",
                    },
                },
            ],
        });
    });
});

describe("POST /api/classes", () => {
    it("should successfully create a class", async () => {
        const classData = {
            level: "Primary 1",
            name: "Class 1A",
            teacherEmail: "mary@gmail.com",
        };

        const teacher = {
            id: "1",
            name: "Mary",
            email: "mary@gmail.com",
        };

        const createdClass = {
            id: "1",
            level: "Primary 1",
            name: "Class 1A",
            teacherId: "1",
        };

        findTeacherByEmail.mockResolvedValue(teacher);
        insertClass.mockResolvedValue(createdClass);

        const response = await request(app)
            .post("/api/classes")
            .send(classData);

        expect(response.status).toBe(201);
        expect(response.body).toEqual({
            data: createdClass,
        });

        expect(findTeacherByEmail).toHaveBeenCalledWith(classData.teacherEmail);

        expect(insertClass).toHaveBeenCalledWith({
            level: classData.level,
            name: classData.name,
            teacherId: teacher.id,
        });
    });

    it("should return 400 when class level is invalid", async () => {
        const classData = {
            level: "Primary 7",
            name: "Class 1A",
            teacherEmail: "mary@gmail.com",
        };

        const response = await request(app)
            .post("/api/classes")
            .send(classData);

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            error: "Please select a valid class level.",
        });

        expect(findTeacherByEmail).not.toHaveBeenCalled();
        expect(insertClass).not.toHaveBeenCalled();
    });

    it("should return 400 when class name is empty", async () => {
        const classData = {
            level: "Primary 1",
            name: "",
            teacherEmail: "mary@gmail.com",
        };

        const response = await request(app)
            .post("/api/classes")
            .send(classData);

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            error: "Class name is required.",
        });

        expect(findTeacherByEmail).not.toHaveBeenCalled();
        expect(insertClass).not.toHaveBeenCalled();
    });

    it("should return 400 when teacher email is invalid", async () => {
        const classData = {
            level: "Primary 1",
            name: "Class 1A",
            teacherEmail: "invalid-email",
        };

        const response = await request(app)
            .post("/api/classes")
            .send(classData);

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            error: "This teacher email address is invalid.",
        });

        expect(findTeacherByEmail).not.toHaveBeenCalled();
        expect(insertClass).not.toHaveBeenCalled();
    });

    it("should return 404 when teacher does not exist", async () => {
        const classData = {
            level: "Primary 1",
            name: "Class 1A",
            teacherEmail: "mary@gmail.com",
        };

        findTeacherByEmail.mockResolvedValue(undefined);

        const response = await request(app)
            .post("/api/classes")
            .send(classData);

        expect(response.status).toBe(404);
        expect(response.body).toEqual({
            error: "This teacher is not found.",
        });

        expect(findTeacherByEmail).toHaveBeenCalledWith(classData.teacherEmail);

        expect(insertClass).not.toHaveBeenCalled();
    });

    it("should return 409 when teacher is already assigned to a class", async () => {
        const classData = {
            level: "Primary 1",
            name: "Class 1A",
            teacherEmail: "mary@gmail.com",
        };

        const teacher = {
            id: "1",
            name: "Mary",
            email: "mary@gmail.com",
        };

        findTeacherByEmail.mockResolvedValue(teacher);

        insertClass.mockRejectedValue({
            code: PG_ERROR_CODES.UNIQUE_VIOLATION,
        });

        const response = await request(app)
            .post("/api/classes")
            .send(classData);

        expect(response.status).toBe(409);
        expect(response.body).toEqual({
            error: "This teacher is already assigned to a class.",
        });

        expect(findTeacherByEmail).toHaveBeenCalledWith(classData.teacherEmail);

        expect(insertClass).toHaveBeenCalledWith({
            level: classData.level,
            name: classData.name,
            teacherId: teacher.id,
        });
    });
});
