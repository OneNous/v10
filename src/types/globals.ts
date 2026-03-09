/**
 * Global object type definitions
 */

// CoilShield Contact Globe global object
export interface CoilShieldContactGlobe {
  page: Document | HTMLElement;
  init(): void;
  [key: string]: any;
}
