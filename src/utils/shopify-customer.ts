/**
 * Shopify Customer Authentication via Storefront API
 *
 * Uses the customerAccessTokenCreate mutation to authenticate customers.
 * Returns a customerAccessToken that can be used for checkout pre-fill
 * and order history retrieval.
 */

import { logger } from "@utils/logger";

const SHOPIFY_STORE_DOMAIN = import.meta.env.PUBLIC_SHOPIFY_STORE_DOMAIN;
const SHOPIFY_STOREFRONT_ACCESS_TOKEN = import.meta.env
  .PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

export interface CustomerAccessToken {
  accessToken: string;
  expiresAt: string;
}

export interface CustomerInfo {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  phone: string | null;
  displayName: string;
}

const CUSTOMER_ACCESS_TOKEN_CREATE_MUTATION = `
  mutation customerAccessTokenCreate($input: CustomerAccessTokenCreateInput!) {
    customerAccessTokenCreate(input: $input) {
      customerAccessToken {
        accessToken
        expiresAt
      }
      customerUserErrors {
        code
        field
        message
      }
    }
  }
`;

const CUSTOMER_ACCESS_TOKEN_DELETE_MUTATION = `
  mutation customerAccessTokenDelete($customerAccessToken: String!) {
    customerAccessTokenDelete(customerAccessToken: $customerAccessToken) {
      deletedAccessToken
      deletedCustomerAccessTokenId
      userErrors {
        field
        message
      }
    }
  }
`;

const CUSTOMER_QUERY = `
  query getCustomer($customerAccessToken: String!) {
    customer(customerAccessToken: $customerAccessToken) {
      id
      email
      firstName
      lastName
      phone
      displayName
    }
  }
`;

async function fetchStorefront<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T | null> {
  if (!SHOPIFY_STORE_DOMAIN || !SHOPIFY_STOREFRONT_ACCESS_TOKEN) {
    return null;
  }

  const url = `https://${SHOPIFY_STORE_DOMAIN}/api/2025-04/graphql.json`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
      throw new Error(`Shopify API error: ${response.status}`);
    }

    const result = await response.json();

    if (result.errors) {
      logger.error("Shopify GraphQL errors:", result.errors);
      return null;
    }

    return result.data as T;
  } catch (error) {
    logger.error("Shopify customer API error:", error);
    return null;
  }
}

/**
 * Authenticate a Shopify customer with email and password.
 * Returns a customer access token on success.
 */
export async function createCustomerAccessToken(
  email: string,
  password: string,
): Promise<{ token: CustomerAccessToken | null; errors: string[] }> {
  const data = await fetchStorefront<{
    customerAccessTokenCreate: {
      customerAccessToken: { accessToken: string; expiresAt: string } | null;
      customerUserErrors: Array<{
        code: string;
        field: string[];
        message: string;
      }>;
    };
  }>(CUSTOMER_ACCESS_TOKEN_CREATE_MUTATION, {
    input: { email, password },
  });

  if (!data?.customerAccessTokenCreate) {
    return { token: null, errors: ["Failed to connect to Shopify"] };
  }

  const { customerAccessToken, customerUserErrors } =
    data.customerAccessTokenCreate;

  if (customerUserErrors?.length > 0) {
    return {
      token: null,
      errors: customerUserErrors.map((e) => e.message),
    };
  }

  if (!customerAccessToken) {
    return { token: null, errors: ["Invalid credentials"] };
  }

  return {
    token: {
      accessToken: customerAccessToken.accessToken,
      expiresAt: customerAccessToken.expiresAt,
    },
    errors: [],
  };
}

/**
 * Delete (revoke) a customer access token.
 */
export async function deleteCustomerAccessToken(
  accessToken: string,
): Promise<boolean> {
  const data = await fetchStorefront<{
    customerAccessTokenDelete: {
      deletedAccessToken: string | null;
      userErrors: Array<{ field: string[]; message: string }>;
    };
  }>(CUSTOMER_ACCESS_TOKEN_DELETE_MUTATION, {
    customerAccessToken: accessToken,
  });

  return !!data?.customerAccessTokenDelete?.deletedAccessToken;
}

/**
 * Get customer info using an access token.
 */
export async function getCustomer(
  accessToken: string,
): Promise<CustomerInfo | null> {
  const data = await fetchStorefront<{
    customer: CustomerInfo | null;
  }>(CUSTOMER_QUERY, { customerAccessToken: accessToken });

  return data?.customer ?? null;
}
