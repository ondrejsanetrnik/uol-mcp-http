/**
 * UOL Accounting REST API v1.0.4 catalog (from https://api.uol.cz/openapi.yaml).
 * Path params use {name} placeholders — substitute real ids in uol_request.
 */
export type UolEndpoint = {
  tag: string;
  method: string;
  path: string;
  description: string;
};

export const UOL_ENDPOINTS: UolEndpoint[] = [
  {
    "tag": "contacts",
    "method": "GET",
    "path": "/v1/contacts",
    "description": "Returns contacts (100 per page)"
  },
  {
    "tag": "contacts",
    "method": "POST",
    "path": "/v1/contacts",
    "description": "Creates new contact"
  },
  {
    "tag": "contacts",
    "method": "GET",
    "path": "/v1/contacts/{contact_id}",
    "description": "Returns single contact by :id"
  },
  {
    "tag": "contacts",
    "method": "PATCH",
    "path": "/v1/contacts/{contact_id}",
    "description": "Updates existing contact by :id"
  },
  {
    "tag": "sales",
    "method": "GET",
    "path": "/v1/sales_invoices",
    "description": "Returns all sales invoices (100 per page)"
  },
  {
    "tag": "sales",
    "method": "POST",
    "path": "/v1/sales_invoices",
    "description": "Creates new sales invoice"
  },
  {
    "tag": "sales",
    "method": "GET",
    "path": "/v1/sales_invoices/{invoice_id}",
    "description": "Returns a single sales invoice by 'invoice_id'. The response format is selected via the 'Accept' header:"
  },
  {
    "tag": "sales",
    "method": "DELETE",
    "path": "/v1/sales_invoices/{invoice_id}",
    "description": "Deletes existing sales invoice by :invoice_id"
  },
  {
    "tag": "sales",
    "method": "PATCH",
    "path": "/v1/sales_invoices/{invoice_id}",
    "description": "Updates existing sales invoice by :invoice_id"
  },
  {
    "tag": "purchases",
    "method": "GET",
    "path": "/v1/purchase_invoices",
    "description": "Returns all purchase invoices (100 per page)"
  },
  {
    "tag": "purchases",
    "method": "POST",
    "path": "/v1/purchase_invoices",
    "description": "Creates single purchase invoice"
  },
  {
    "tag": "purchases",
    "method": "GET",
    "path": "/v1/purchase_invoices/{invoice_id}",
    "description": "Returns single purchase invoice by :number"
  },
  {
    "tag": "purchases",
    "method": "PATCH",
    "path": "/v1/purchase_invoices/{invoice_id}",
    "description": "Updates existing purchase invoice by :invoice_id"
  },
  {
    "tag": "purchases",
    "method": "GET",
    "path": "/v1/purchase_orders",
    "description": "Returns purchase order (100 per page)"
  },
  {
    "tag": "purchases",
    "method": "GET",
    "path": "/v1/purchase_orders/{order_id}",
    "description": "Returns single purchase order by :id"
  },
  {
    "tag": "sales",
    "method": "GET",
    "path": "/v1/retails",
    "description": "Returns retails (100 per page)"
  },
  {
    "tag": "sales",
    "method": "GET",
    "path": "/v1/retails/{gid}",
    "description": "Returns single retail by :gid"
  },
  {
    "tag": "sales",
    "method": "GET",
    "path": "/v1/sales_orders",
    "description": "Returns sales order (100 per page)"
  },
  {
    "tag": "sales",
    "method": "GET",
    "path": "/v1/sales_orders/{order_id}",
    "description": "Returns single sales order by :id"
  },
  {
    "tag": "products",
    "method": "GET",
    "path": "/v1/products",
    "description": "Returns products (100 per page)"
  },
  {
    "tag": "products",
    "method": "POST",
    "path": "/v1/products",
    "description": "Creates new product"
  },
  {
    "tag": "products",
    "method": "GET",
    "path": "/v1/products/{product_id}",
    "description": "Returns single product by :id"
  },
  {
    "tag": "products",
    "method": "PATCH",
    "path": "/v1/products/{product_id}",
    "description": "Updates existing product by :product_id"
  },
  {
    "tag": "system",
    "method": "GET",
    "path": "/v1/currencies",
    "description": "Returns currencies (100 per page)"
  },
  {
    "tag": "system",
    "method": "GET",
    "path": "/v1/currencies/{currency_id}",
    "description": "Returns single currency by :id"
  },
  {
    "tag": "system",
    "method": "GET",
    "path": "/v1/countries",
    "description": "Returns countries (100 per page)"
  },
  {
    "tag": "system",
    "method": "GET",
    "path": "/v1/countries/{country_id}",
    "description": "Returns single country by :id"
  },
  {
    "tag": "my_company",
    "method": "GET",
    "path": "/v1/contracts",
    "description": "Returns contracts (100 per page)"
  },
  {
    "tag": "my_company",
    "method": "POST",
    "path": "/v1/contracts",
    "description": "Creates new contract"
  },
  {
    "tag": "my_company",
    "method": "GET",
    "path": "/v1/contracts/{contract_id}",
    "description": "Returns single contract by :id"
  },
  {
    "tag": "my_company",
    "method": "PATCH",
    "path": "/v1/contracts/{contract_id}",
    "description": "Updates contract by :id"
  },
  {
    "tag": "contacts",
    "method": "GET",
    "path": "/v1/contact_bank_accounts",
    "description": "Returns contact_bank_accounts (100 per page)"
  },
  {
    "tag": "contacts",
    "method": "POST",
    "path": "/v1/contact_bank_accounts",
    "description": "Creates new contact bank account"
  },
  {
    "tag": "contacts",
    "method": "GET",
    "path": "/v1/contact_bank_accounts/{bank_account_id}",
    "description": "Returns single contact_bank_account by :bank_account_id"
  },
  {
    "tag": "banks",
    "method": "GET",
    "path": "/v1/my_bank_accounts",
    "description": "Returns my_bank_accounts (100 per page)"
  },
  {
    "tag": "banks",
    "method": "GET",
    "path": "/v1/my_bank_accounts/{bank_account_id}",
    "description": "Returns single my_bank_account by :id"
  },
  {
    "tag": "banks",
    "method": "GET",
    "path": "/v1/bank_balances",
    "description": "Returns bank account balance snapshots (100 per page), newest first."
  },
  {
    "tag": "my_company",
    "method": "GET",
    "path": "/v1/departments",
    "description": "Returns departments (100 per page)"
  },
  {
    "tag": "my_company",
    "method": "GET",
    "path": "/v1/departments/{department_id}",
    "description": "Returns single department by :id"
  },
  {
    "tag": "system",
    "method": "GET",
    "path": "/v1/predefined_texts",
    "description": "Returns predefined texts (100 per page)"
  },
  {
    "tag": "system",
    "method": "GET",
    "path": "/v1/predefined_texts/{id}",
    "description": "Returns single predefined text by :id"
  },
  {
    "tag": "my_company",
    "method": "GET",
    "path": "/v1/my_companies",
    "description": "Returns my_companies (100 per page)"
  },
  {
    "tag": "my_company",
    "method": "GET",
    "path": "/v1/my_companies/{my_company_id}",
    "description": "Returns single my_company by :id"
  },
  {
    "tag": "products",
    "method": "GET",
    "path": "/v1/product_categories",
    "description": "Returns product categories (100 per page)"
  },
  {
    "tag": "products",
    "method": "GET",
    "path": "/v1/product_categories/{type_id}",
    "description": "Returns single product category by :id"
  },
  {
    "tag": "accounting",
    "method": "GET",
    "path": "/v1/accounting_records",
    "description": "Returns accounting records (100 per page)"
  },
  {
    "tag": "accounting",
    "method": "GET",
    "path": "/v1/accounting_records/{id}",
    "description": "Returns single accounting record by :id"
  },
  {
    "tag": "cashes",
    "method": "GET",
    "path": "/v1/petty_cashes",
    "description": "Returns petty cashes (100 per page)"
  },
  {
    "tag": "cashes",
    "method": "GET",
    "path": "/v1/petty_cashes/{petty_cash_id}",
    "description": "Returns single petty cash by :id"
  },
  {
    "tag": "banks",
    "method": "GET",
    "path": "/v1/demands_for_payment",
    "description": "Returns demands for payment (100 per page)"
  },
  {
    "tag": "banks",
    "method": "POST",
    "path": "/v1/demands_for_payment",
    "description": "Creates new demand for payment"
  },
  {
    "tag": "banks",
    "method": "GET",
    "path": "/v1/demands_for_payment/{id}",
    "description": "Returns single demand for payment by :id"
  },
  {
    "tag": "banks",
    "method": "PATCH",
    "path": "/v1/demands_for_payment/{reminder_id}",
    "description": "Updates existing demand for payment by :reminder_id"
  },
  {
    "tag": "accounting",
    "method": "GET",
    "path": "/v1/receivables",
    "description": "Returns receivables"
  },
  {
    "tag": "accounting",
    "method": "GET",
    "path": "/v1/receivables/{invoice_id}",
    "description": "Returns single receivable by invoice_id"
  },
  {
    "tag": "products",
    "method": "GET",
    "path": "/v1/price_lists",
    "description": "Returns price_lists (100 per page)"
  },
  {
    "tag": "products",
    "method": "GET",
    "path": "/v1/price_lists/{price_list_id}",
    "description": "Returns single price_list by :id"
  },
  {
    "tag": "system",
    "method": "POST",
    "path": "/v1/repairs",
    "description": "Repair document"
  },
  {
    "tag": "documents",
    "method": "GET",
    "path": "/v1/uploaded_documents",
    "description": "Returns uploaded documents (100 per page)"
  },
  {
    "tag": "documents",
    "method": "POST",
    "path": "/v1/uploaded_documents",
    "description": "Uploads new document"
  },
  {
    "tag": "documents",
    "method": "GET",
    "path": "/v1/uploaded_documents/{id}",
    "description": "Returns single uploaded document by :id"
  },
  {
    "tag": "documents",
    "method": "PATCH",
    "path": "/v1/uploaded_documents/{id}",
    "description": "Update uploaded document by :id"
  },
  {
    "tag": "documents",
    "method": "GET",
    "path": "/v1/uploaded_documents/{uploaded_document_id}/pairings",
    "description": "Returns documents paired with uploaded document"
  },
  {
    "tag": "documents",
    "method": "POST",
    "path": "/v1/uploaded_documents/{uploaded_document_id}/pairings",
    "description": "Pairs uploaded document with bookkeeping documents"
  },
  {
    "tag": "system",
    "method": "GET",
    "path": "/v1/document_templates",
    "description": ""
  },
  {
    "tag": "banks",
    "method": "GET",
    "path": "/v1/bank_movements",
    "description": "Returns bank movements (100 per page)"
  },
  {
    "tag": "banks",
    "method": "POST",
    "path": "/v1/bank_movements",
    "description": "Create new bank movement"
  },
  {
    "tag": "banks",
    "method": "GET",
    "path": "/v1/bank_movements/{gid}",
    "description": "Show single bank movement"
  },
  {
    "tag": "banks",
    "method": "PATCH",
    "path": "/v1/bank_movements/{gid}",
    "description": "Update bank movement"
  },
  {
    "tag": "banks",
    "method": "GET",
    "path": "/v1/bank_movement_items",
    "description": "Returns bank movement items (100 per page)"
  },
  {
    "tag": "system",
    "method": "GET",
    "path": "/v1/payment_rules",
    "description": "Returns payment rules (100 per page)"
  },
  {
    "tag": "system",
    "method": "GET",
    "path": "/v1/payment_rules/{gid}",
    "description": "Returns single payment rule by :gid"
  },
  {
    "tag": "cashes",
    "method": "GET",
    "path": "/v1/petty_cash_incomes",
    "description": "Returns petty cash incomes (100 per page)"
  },
  {
    "tag": "cashes",
    "method": "POST",
    "path": "/v1/petty_cash_incomes",
    "description": "Creates new petty cash income"
  },
  {
    "tag": "cashes",
    "method": "GET",
    "path": "/v1/petty_cash_incomes/{gid}",
    "description": "Returns single petty_cash_income by :gid"
  },
  {
    "tag": "cashes",
    "method": "GET",
    "path": "/v1/petty_cash_disburstments",
    "description": "Returns petty cash incomes (100 per page)"
  },
  {
    "tag": "cashes",
    "method": "POST",
    "path": "/v1/petty_cash_disburstments",
    "description": "Creates new petty cash disburstment"
  },
  {
    "tag": "cashes",
    "method": "GET",
    "path": "/v1/petty_cash_disburstments/{gid}",
    "description": "Returns single petty_cash_disburstment by :gid"
  },
  {
    "tag": "accounting",
    "method": "GET",
    "path": "/v1/internal_documents",
    "description": "Returns all internal documents (100 per page)"
  },
  {
    "tag": "accounting",
    "method": "POST",
    "path": "/v1/internal_documents",
    "description": "Creates new internal document"
  },
  {
    "tag": "accounting",
    "method": "GET",
    "path": "/v1/internal_documents/{id}",
    "description": "Returns single internal document by :id"
  },
  {
    "tag": "accounting",
    "method": "PATCH",
    "path": "/v1/internal_documents/{id}",
    "description": "Updates existing sales invoice by :invoice_id"
  },
  {
    "tag": "documents",
    "method": "GET",
    "path": "/v1/document_pairings",
    "description": ""
  },
  {
    "tag": "documents",
    "method": "GET",
    "path": "/v1/uploaded_document_tags",
    "description": "Returns paginated list of all tags"
  },
  {
    "tag": "documents",
    "method": "GET",
    "path": "/v1/uploaded_documents/{uploaded_document_id}/tags",
    "description": "Returns paginated list of tags for document"
  },
  {
    "tag": "documents",
    "method": "POST",
    "path": "/v1/uploaded_documents/{uploaded_document_id}/tags",
    "description": "Creates tag for document"
  },
  {
    "tag": "documents",
    "method": "GET",
    "path": "/v1/uploaded_documents/{uploaded_document_id}/tags/{id}",
    "description": "Returns tag"
  },
  {
    "tag": "documents",
    "method": "DELETE",
    "path": "/v1/uploaded_documents/{uploaded_document_id}/tags/{id}",
    "description": "Removes tag"
  },
  {
    "tag": "warehouse",
    "method": "GET",
    "path": "/v1/warehouse/statuses",
    "description": "Returns all warehouse statuses"
  },
  {
    "tag": "system",
    "method": "GET",
    "path": "/v1/ping",
    "description": "Returns pong"
  }
];

export function filterEndpoints(filter?: string): UolEndpoint[] {
  const q = filter?.trim().toLowerCase();
  if (!q) {
    return UOL_ENDPOINTS;
  }
  return UOL_ENDPOINTS.filter((item) =>
    item.tag.toLowerCase().includes(q) ||
    item.method.toLowerCase().includes(q) ||
    item.path.toLowerCase().includes(q) ||
    item.description.toLowerCase().includes(q)
  );
}
