import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

import { filterEndpoints } from './endpoints.js';
import {
  isWriteMethod,
  UolApiError,
  uolFetch,
} from './uol-client.js';

const MAX_JSON_CHARS = 80_000;
const DEFAULT_PER_PAGE = 20;
const MAX_PER_PAGE = 50;

const RATE_LIMIT_NOTE =
  'UOL rate limit: 30 requests / 10 seconds (receivables: 10 / 10 seconds). HTTP 429 lasts 30 seconds.';

const pageSchema = z
  .number()
  .int()
  .min(1)
  .optional()
  .describe('Page number (default 1)');

const perPageSchema = z
  .number()
  .int()
  .min(1)
  .max(MAX_PER_PAGE)
  .optional()
  .describe(`Results per page (default ${DEFAULT_PER_PAGE}, max ${MAX_PER_PAGE})`);

function jsonText(value: unknown): string {
  const text = JSON.stringify(value, null, 2);
  if (text.length <= MAX_JSON_CHARS) {
    return text;
  }
  return `${text.slice(0, MAX_JSON_CHARS)}\n… truncated at ${MAX_JSON_CHARS} characters`;
}

function ok(value: unknown) {
  return { content: [{ type: 'text' as const, text: jsonText(value) }] };
}

function fail(message: string) {
  return {
    content: [{ type: 'text' as const, text: message }],
    isError: true,
  };
}

async function callUol(
  method: string,
  path: string,
  query?: Record<string, string | number | boolean | null | undefined>,
  body?: unknown,
) {
  try {
    const data = await uolFetch({ method, path, query, body });
    return ok(data);
  } catch (error) {
    if (error instanceof UolApiError) {
      return fail(
        jsonText({
          error: error.message,
          status: error.statusCode ?? null,
          body: error.body ?? null,
        }),
      );
    }
    throw error;
  }
}

function withPaging(query: {
  page?: number;
  per_page?: number;
  [key: string]: string | number | boolean | null | undefined;
}): Record<string, string | number | boolean | null | undefined> {
  return {
    ...query,
    page: query.page ?? 1,
    per_page: query.per_page ?? DEFAULT_PER_PAGE,
  };
}

export function createUolMcpServer(): McpServer {
  const server = new McpServer({ name: 'uol-mcp', version: '1.0.0' });

  server.registerTool(
    'uol_ping',
    {
      description: `Check UOL API auth (GET /v1/ping). ${RATE_LIMIT_NOTE}`,
      inputSchema: {},
    },
    async () => callUol('GET', '/v1/ping'),
  );

  server.registerTool(
    'uol_search_contacts',
    {
      description: `Search contacts (GET /v1/contacts). Match name, IČ (company_number), DIČ (vatin), or shop email as external_id. ${RATE_LIMIT_NOTE}`,
      inputSchema: {
        q: z.string().optional().describe('Name, contact code, or note'),
        name: z.string().optional(),
        company_number: z.string().optional().describe('IČ / company number'),
        vatin: z.string().optional().describe('DIČ / VAT ID'),
        external_id: z.string().optional().describe('External code (shop often uses email)'),
        country: z.string().optional().describe('Country code, e.g. CZ'),
        page: pageSchema,
        per_page: perPageSchema,
      },
    },
    async (args) =>
      callUol('GET', '/v1/contacts', withPaging(args)),
  );

  server.registerTool(
    'uol_get_contact',
    {
      description: 'Get one contact by UOL contact id/code (GET /v1/contacts/{id}).',
      inputSchema: {
        contact_id: z.string().min(1).describe('UOL contact code, e.g. alzacz_as'),
      },
    },
    async ({ contact_id }) => callUol('GET', `/v1/contacts/${contact_id}`),
  );

  server.registerTool(
    'uol_search_sales_invoices',
    {
      description: `Search issued invoices (GET /v1/sales_invoices). Gramodesky order id is often specific_symbol; shop external_id may be pp-{orderId}. ${RATE_LIMIT_NOTE}`,
      inputSchema: {
        q: z.string().optional().describe('Invoice number, buyer name, or text'),
        specific_symbol: z.string().optional().describe('Often the shop order id'),
        variable_symbol: z.string().optional(),
        external_id: z.string().optional().describe('Shop external id, e.g. pp-12345'),
        public_id: z.string().optional().describe('Partial evidence number'),
        public_id_eq: z.string().optional().describe('Exact evidence number'),
        buyer_id: z.string().optional(),
        issue_date_from: z.string().optional().describe('YYYY-MM-DD'),
        issue_date_till: z.string().optional().describe('YYYY-MM-DD'),
        type: z.string().optional().describe('e.g. invoice, proforma'),
        page: pageSchema,
        per_page: perPageSchema,
      },
    },
    async (args) =>
      callUol('GET', '/v1/sales_invoices', withPaging(args)),
  );

  server.registerTool(
    'uol_get_sales_invoice',
    {
      description: 'Get one sales invoice as JSON (GET /v1/sales_invoices/{id}). PDF is not returned.',
      inputSchema: {
        invoice_id: z.string().min(1),
      },
    },
    async ({ invoice_id }) =>
      callUol('GET', `/v1/sales_invoices/${invoice_id}`),
  );

  server.registerTool(
    'uol_search_purchase_invoices',
    {
      description: `Search received invoices (GET /v1/purchase_invoices). ${RATE_LIMIT_NOTE}`,
      inputSchema: {
        q: z.string().optional(),
        specific_symbol: z.string().optional(),
        variable_symbol: z.string().optional(),
        external_id: z.string().optional(),
        public_id: z.string().optional(),
        public_id_eq: z.string().optional(),
        seller_id: z.string().optional(),
        received_date_from: z.string().optional().describe('YYYY-MM-DD'),
        received_date_till: z.string().optional().describe('YYYY-MM-DD'),
        page: pageSchema,
        per_page: perPageSchema,
      },
    },
    async (args) =>
      callUol('GET', '/v1/purchase_invoices', withPaging(args)),
  );

  server.registerTool(
    'uol_get_purchase_invoice',
    {
      description: 'Get one purchase invoice (GET /v1/purchase_invoices/{id}).',
      inputSchema: {
        invoice_id: z.string().min(1),
      },
    },
    async ({ invoice_id }) =>
      callUol('GET', `/v1/purchase_invoices/${invoice_id}`),
  );

  server.registerTool(
    'uol_search_bank_movements',
    {
      description: `List bank movements (GET /v1/bank_movements). OpenAPI lists page/per_page; extra filters can be sent via uol_request. ${RATE_LIMIT_NOTE}`,
      inputSchema: {
        page: pageSchema,
        per_page: perPageSchema,
      },
    },
    async (args) =>
      callUol('GET', '/v1/bank_movements', withPaging(args)),
  );

  server.registerTool(
    'uol_get_bank_balances',
    {
      description: `Bank balance snapshots, newest first (GET /v1/bank_balances). Not the live reconciled balance. ${RATE_LIMIT_NOTE}`,
      inputSchema: {
        bank_account_id: z.string().optional().describe('UOL bank account code'),
        date_from: z.string().optional().describe('YYYY-MM-DD'),
        date_to: z.string().optional().describe('YYYY-MM-DD'),
        page: pageSchema,
        per_page: perPageSchema,
      },
    },
    async (args) =>
      callUol('GET', '/v1/bank_balances', withPaging(args)),
  );

  server.registerTool(
    'uol_search_receivables',
    {
      description: `Open / paid receivables (GET /v1/receivables). Stricter rate limit: 10 requests / 10 seconds.`,
      inputSchema: {
        invoice_id: z.string().optional(),
        contact_id: z.string().optional(),
        state: z.string().optional().describe('paid, unpaid, or all'),
        date_to: z.string().optional(),
        due_date_from: z.string().optional(),
        due_date_to: z.string().optional(),
        invoice_issue_date_from: z.string().optional(),
        invoice_issue_date_to: z.string().optional(),
        page: pageSchema,
        per_page: perPageSchema,
      },
    },
    async (args) =>
      callUol('GET', '/v1/receivables', withPaging(args)),
  );

  server.registerTool(
    'uol_search_products',
    {
      description: `Search products (GET /v1/products). ${RATE_LIMIT_NOTE}`,
      inputSchema: {
        q: z.string().optional(),
        barcode: z.string().optional().describe('EAN / barcode'),
        hidden: z.enum(['all', 'yes', 'no']).optional(),
        page: pageSchema,
        per_page: perPageSchema,
      },
    },
    async (args) =>
      callUol('GET', '/v1/products', withPaging(args)),
  );

  server.registerTool(
    'uol_get_product',
    {
      description: 'Get one product by UOL product id (GET /v1/products/{id}).',
      inputSchema: {
        product_id: z.string().min(1),
      },
    },
    async ({ product_id }) => callUol('GET', `/v1/products/${product_id}`),
  );

  server.registerTool(
    'uol_list_endpoints',
    {
      description:
        'List UOL REST endpoints (method + path + tag) from the public OpenAPI spec. Use filter like "sales", "banks", "invoice". Then call unknown ones via uol_request.',
      inputSchema: {
        filter: z
          .string()
          .optional()
          .describe('Substring match on tag, method, path, or description'),
      },
    },
    async ({ filter }) => {
      const items = filterEndpoints(filter);
      return ok({
        count: items.length,
        spec: 'https://api.uol.cz/openapi.yaml',
        items,
      });
    },
  );

  server.registerTool(
    'uol_request',
    {
      description: `Call any UOL /v1 path. GET runs immediately. POST/PATCH/PUT/DELETE return a preview unless confirm=true. ${RATE_LIMIT_NOTE}`,
      inputSchema: {
        method: z
          .enum(['GET', 'POST', 'PATCH', 'PUT', 'DELETE'])
          .describe('HTTP method'),
        path: z
          .string()
          .min(1)
          .describe('Relative path starting with /v1/, e.g. /v1/contacts/alzacz_as'),
        query: z
          .record(z.union([z.string(), z.number(), z.boolean(), z.null()]))
          .optional()
          .describe('Query string parameters'),
        body: z
          .record(z.unknown())
          .optional()
          .describe('JSON body for POST/PATCH/PUT. UOL wants booleans as strings.'),
        confirm: z
          .boolean()
          .optional()
          .describe('Must be true to execute writes (POST/PATCH/PUT/DELETE)'),
      },
    },
    async ({ method, path, query, body, confirm }) => {
      if (isWriteMethod(method) && confirm !== true) {
        return ok({
          preview: true,
          message:
            'Write not sent. Re-run the same call with confirm=true to execute it against UOL.',
          method,
          path,
          query: query ?? null,
          body: body ?? null,
        });
      }

      return callUol(method, path, query, body);
    },
  );

  return server;
}
