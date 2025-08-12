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
        Action: "addnoforce", // Don't overwrite existing contacts
        Properties: {
          signup_source: "techbrew_website",
          signup_date: new Date().toISOString(),
        },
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
      
      // Contact already exists
      if (mailjetError.statusCode === 400) {
        return res.json({
          success: true,
          message: "You're already signed up for updates!",
        });
      }
    }

    res.status(500).json({
      success: false,
      error: "Failed to sign up for updates. Please try again.",
    });
  }
};
