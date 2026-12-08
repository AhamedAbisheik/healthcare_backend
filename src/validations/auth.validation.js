const { z } = require("zod");

const registerSchema = z.object({
    body: z.object({
        name: z.string()
            .trim()
            .min(2, "Name must contain at least 2 characters"),

        email: z.string()
            .trim()
            .email("Please enter a valid email")
            .toLowerCase(),

        phone: z.string()
            .regex(/^\d{10}$/, "Phone must contain 10 digits"),

        password: z.string()
            .min(8, "Password must contain at least 8 characters"),

        gender: z.enum(["Male", "Female", "Other"]).optional()
    }),

    params: z.object({}),
    query: z.object({})
});

module.exports = {
    registerSchema
};