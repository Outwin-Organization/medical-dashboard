import { z } from "zod";

export const bookingSchema = z.object({
    id: z.string().uuid("Invalid booking ID").optional(),
    patientId: z.string().uuid("Invalid patient ID"),
    doctorId: z.string().uuid("Invalid doctor ID"),

    name: z.string().min(3, "Name must be at least 3 characters long"),
    phone: z.string().min(11, "Phone number must be at least 11 digits long"),
    // service_id: z.string().uuid('errors.service_error'),

    bookingDate: z.coerce.date({ message: "Invalid date format" })
        .refine((date) => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const selectedDate = new Date(date);
            selectedDate.setHours(0, 0, 0, 0);

            return selectedDate >= today;
        }, {
            message: "Appointment date cannot be in the past",
        }),

    timeSlot: z.string().min(1, "Time slot is required"),

    notes: z.string().max(500, "Notes cannot exceed 500 characters").optional(),
    status: z.enum(["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"]).default("PENDING"),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),
});

export type Booking = z.infer<typeof bookingSchema>;