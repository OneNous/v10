/**
 * Form-related type definitions
 */

// Block list configuration
export interface BlockListConfig {
  enabled: boolean;
  additionalBlockedDomains?: string[];
}

// Form validation result
export interface FormValidationResult {
  isValid: boolean;
  errors?: string[];
}

// Email domain validation
export interface EmailDomainValidation {
  isBlocked: boolean;
  domain: string;
}
