/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Email signup request body
 */
export interface EmailSignupRequest {
  email: string;
}

/**
 * Email signup response
 */
export interface EmailSignupResponse {
  success: boolean;
  message: string;
  error?: string;
}
