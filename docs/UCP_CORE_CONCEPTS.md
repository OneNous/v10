# Universal Commerce Protocol (UCP) – Core Concepts

Reference from [UCP Core Concepts](https://ucp.dev/documentation/core-concepts/). UCP is an open standard for interoperability between consumer surfaces, businesses, payment providers, and identity providers.

## Overview

UCP provides a standardized common language and functional primitives so that:

- **Consumer surfaces/platforms** can discover business capabilities and facilitate purchases.
- **Businesses** can expose inventory and retail logic in a standard way without custom integrations per platform.
- **Payment & credential providers** can securely exchange tokens and credentials.

## Key Goals

- **Interoperability** – Bridge consumer surfaces, businesses, and payment ecosystems.
- **Discovery** – Let consumer surfaces discover what businesses support (e.g. guest checkout, loyalty programs).
- **Security** – Standards-based (OAuth 2.0, PCI-DSS–aligned) exchange of user and payment data.
- **Agentic commerce** – Enable AI agents to act on behalf of users (e.g. “Find a headset under $100 and buy it”).

## Roles & Participants

| Role                               | Description                                                                                                                                         | Examples                                                |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| **Platform (Application/Agent)**   | Consumer-facing surface acting on behalf of the user. Discovers business capabilities, starts checkout sessions, presents UI or conversation.       | AI assistants, super apps, search engines               |
| **Business**                       | Sells goods or services; **Merchant of Record (MoR)**. Exposes capabilities (inventory, pricing, tax), fulfills orders, processes payments via PSP. | Retailers, airlines, hotels, service providers          |
| **Credential Provider (CP)**       | Manages and shares sensitive user data (payment instruments, shipping). Authenticates user, issues payment tokens, holds PII.                       | Digital wallets (Google, Apple Pay), identity providers |
| **Payment Service Provider (PSP)** | Processes payments for businesses. Authorizes/captures, settlements, card networks. Uses tokens from CP.                                            | Stripe, Adyen, PayPal, Braintree                        |

## Core Constructs

- **Capabilities** – Core features a business supports (“verbs” of the protocol).  
  Examples: Checkout, Identity Linking, Order.

- **Extensions** – Optional capabilities that extend another via `extends`; listed in `ucp.capabilities[]`.  
  Examples: Discounts (extends Checkout), AP2 Mandates (extends Checkout).

- **Services** – Transport layers for exchanging data. UCP is transport-agnostic with defined bindings:  
  Examples: REST API (primary), **MCP (Model Context Protocol)**, A2A (Agent2Agent).

## UCP and This Project

- The [UCP spec](https://ucp.dev/specification/overview/) defines Checkout, Order, Identity Linking, Payment Handlers, and extensions (e.g. Fulfillment, Discounts).
- An **MCP server** ([ucp-mcp](https://github.com/sakinaroufid/ucp-mcp)) exposes UCP schemas and tools (e.g. `list_schemas`, `discover_merchant`, `generate_checkout_request`) for use in Cursor/agents.
- See **docs/UCP_MCP_SETUP.md** for enabling the UCP MCP server in this project.

## Links

- [UCP documentation](https://ucp.dev/documentation/core-concepts/)
- [UCP specification](https://ucp.dev/specification/overview/)
- [UCP on GitHub](https://github.com/Universal-Commerce-Protocol/ucp)
- [UCP MCP server (ucp-mcp)](https://github.com/sakinaroufid/ucp-mcp)
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io/)
