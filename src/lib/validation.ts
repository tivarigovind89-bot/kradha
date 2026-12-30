import { z } from "zod";

export const registerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name is too long."),
  mobileNumber: z
    .string()
    .trim()
    .min(10, "Please enter a valid 10-digit Indian mobile number.")
    .max(16, "Mobile number is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  city: z
    .string()
    .trim()
    .min(2, "Please enter your city.")
    .max(80, "City name is too long."),
  companyName: z
    .string()
    .trim()
    .max(120, "Company name is too long.")
    .optional()
    .or(z.literal("")),
});

export const sendOtpSchema = z.object({
  mobileNumber: z
    .string()
    .trim()
    .min(10, "Please enter a valid 10-digit Indian mobile number.")
    .max(16),
  purpose: z.enum(["REGISTER", "LOGIN"]).default("LOGIN"),
});

export const verifyOtpSchema = z.object({
  mobileNumber: z
    .string()
    .trim()
    .min(10, "Please enter a valid mobile number.")
    .max(16),
  otp: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Please enter the 6-digit OTP code."),
  purpose: z.enum(["REGISTER", "LOGIN"]).default("LOGIN"),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Enter a valid admin email address."),
  password: z.string().min(6, "Enter your password."),
});

export const createEnquirySchema = z.object({
  enquiryType: z.enum(["SECURITY", "HOUSEKEEPING", "BOTH"], {
    message: "Please select an enquiry type.",
  }),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter the company or organization name.")
    .max(140, "Company name is too long."),
  requiredStaffCount: z.coerce
    .number()
    .int("Staff count must be a whole number.")
    .min(1, "Please request at least 1 staff member.")
    .max(5000, "For deployments above 5,000 staff, please call our office directly."),
  address: z
    .string()
    .trim()
    .min(10, "Please enter the complete deployment address.")
    .max(500, "Address is too long."),
  description: z
    .string()
    .trim()
    .min(10, "Please briefly describe your security or housekeeping requirement.")
    .max(2000, "Description is too long."),
  customerRemark: z
    .string()
    .trim()
    .max(1000, "Remark is too long.")
    .optional()
    .or(z.literal("")),
});

export const updateEnquiryStatusSchema = z.object({
  status: z.enum(["NEW", "IN_PROGRESS", "CONTACTED", "COMPLETED"]),
});

export const addEnquiryRemarkSchema = z.object({
  note: z
    .string()
    .trim()
    .min(2, "Remark cannot be empty.")
    .max(1000, "Remark is too long."),
});

export const updateCustomerSchema = z.object({
  fullName: z.string().trim().min(2).max(100).optional(),
  email: z.string().trim().email().optional().or(z.literal("")),
  city: z.string().trim().min(2).max(80).optional(),
  companyName: z.string().trim().max(120).optional().or(z.literal("")),
  isActive: z.boolean().optional(),
});

export const contactMessageSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  phone: z.string().trim().min(10, "Please enter a valid contact number.").max(20),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  subject: z.string().trim().min(3, "Please enter a subject.").max(140),
  message: z
    .string()
    .trim()
    .min(10, "Please enter your message (at least 10 characters).")
    .max(2000),
});

