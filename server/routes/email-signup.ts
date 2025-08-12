import { RequestHandler } from "express";
import Mailjet from "node-mailjet";
import { z } from "zod";

// Input validation schema
const EmailSignupSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const handleEmailSignup: RequestHandler = async (req, res) => {
  try {
    // Validate input
    const { email } = EmailSignupSchema.parse(req.body);

    // Check for required environment variables
    const apiKey = process.env.MAILJET_API_KEY;
    const apiSecret = process.env.MAILJET_API_SECRET;
    const listId = process.env.MAILJET_LIST_ID;

    if (!apiKey || !apiSecret || !listId) {
      console.error("Missing Mailjet configuration:", {
        hasApiKey: !!apiKey,
        hasApiSecret: !!apiSecret,
        hasListId: !!listId,
      });
      return res.status(500).json({
        success: false,
        error: "Email service configuration error",
      });
    }

    // Initialize Mailjet
    const mailjet = Mailjet.apiConnect(apiKey, apiSecret);

    // Add contact to Mailjet list
    const result = await mailjet
      .post("contactslist", { version: "v3" })
      .id(listId)
      .action("managecontact")
      .request({
        Email: email,
        Action: "addforce", // Use addforce to handle existing contacts gracefully
      });

    console.log("Mailjet response:", result.body);

    res.json({
      success: true,
      message: "Successfully signed up for updates!",
    });
  } catch (error) {
    console.error("Email signup error:", error);

    // Handle validation errors
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: error.errors[0].message,
      });
    }

    // Handle Mailjet API errors
    if (error && typeof error === "object" && "statusCode" in error) {
      const mailjetError = error as any;
      const errorMessage =
        mailjetError.ErrorMessage ||
        mailjetError.originalMessage ||
        "Unknown error";

      console.error("Mailjet API error details:", {
        statusCode: mailjetError.statusCode,
        errorMessage,
        data: mailjetError.response?.data,
      });

      // Only treat specific duplicate contact errors as success
      if (
        mailjetError.statusCode === 400 &&
        (errorMessage.includes("already exists") ||
          errorMessage.includes("duplicate") ||
          errorMessage.includes("Contact already in list"))
      ) {
        return res.json({
          success: true,
          message: "You're already signed up for updates!",
        });
      }

      // For other 400 errors, return more specific error messages
      if (mailjetError.statusCode === 400) {
        return res.status(400).json({
          success: false,
          error: `Configuration error: ${errorMessage}`,
        });
      }

      // For other status codes
      return res.status(mailjetError.statusCode || 500).json({
        success: false,
        error: `Email service error: ${errorMessage}`,
      });
    }

    res.status(500).json({
      success: false,
      error: "Failed to sign up for updates. Please try again.",
    });
  }
};
