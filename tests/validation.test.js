const { validateReservation } = require("../lib/validation");

describe("validateReservation", () => {
    const validDates = {
        pickup_at: "2026-12-21T08:00:00",
        due_at: "2026-12-21T16:00:00"
    };

    test("accepts valid purpose and dates", () => {
        const res = validateReservation({
            purpose: "Thesis defense presentation",
            ...validDates
        });
        expect(res.valid).toBe(true);
        expect(res.errors).toEqual([]);
    });

    test("trims whitespace around purpose", () => {
        const res = validateReservation({
            purpose: "   Class demo   ",
            ...validDates
        });
        expect(res.valid).toBe(true);
        expect(res.value.purpose).toBe("Class demo");
    });

    test("accepts purpose at exact minimum length (5 chars)", () => {
        const res = validateReservation({ purpose: "Study", ...validDates });
        expect(res.valid).toBe(true);
    });

    test("rejects purpose shorter than 5 characters", () => {
        const res = validateReservation({ purpose: "Test", ...validDates });
        expect(res.valid).toBe(false);
        expect(res.errors[0]).toMatch(/5–255/);
    });

    test("rejects empty or missing purpose", () => {
        const res = validateReservation({ purpose: "   ", ...validDates });
        expect(res.valid).toBe(false);
    });

    test("accepts purpose at exact maximum length (255 chars)", () => {
        const res = validateReservation({ purpose: "a".repeat(255), ...validDates });
        expect(res.valid).toBe(true);
    });

    test("rejects purpose longer than 255 characters", () => {
        const res = validateReservation({ purpose: "a".repeat(256), ...validDates });
        expect(res.valid).toBe(false);
    });

    test("rejects when due_at is earlier than pickup_at", () => {
        const res = validateReservation({
            purpose: "Valid purpose",
            pickup_at: "2026-12-22T10:00:00",
            due_at: "2026-12-21T10:00:00"
        });
        expect(res.valid).toBe(false);
        expect(res.errors[0]).toMatch(/after pickup/);
    });

    test("rejects when due_at equals pickup_at", () => {
        const res = validateReservation({
            purpose: "Valid purpose",
            pickup_at: "2026-12-21T10:00:00",
            due_at: "2026-12-21T10:00:00"
        });
        expect(res.valid).toBe(false);
    });

    test("rejects invalid date strings", () => {
        const res = validateReservation({
            purpose: "Valid purpose",
            pickup_at: "not-a-date",
            due_at: "2026-12-21T10:00:00"
        });
        expect(res.valid).toBe(false);
        expect(res.errors[0]).toMatch(/valid pickup and due dates/i);
    });
});