export class UolApiError extends Error {
  public override readonly name = 'UolApiError';

  constructor(
    message: string,
    public statusCode?: number,
    public body?: unknown,
  ) {
    super(message);
  }
}

const WRITE_METHODS = new Set(['POST', 'PATCH', 'PUT', 'DELETE']);

export function isWriteMethod(method: string): boolean {
  return WRITE_METHODS.has(method.toUpperCase());
}

export function normalizeBaseUrl(raw: string): string {
  let url = raw.trim().replace(/\/+$/, '');
  if (url.endsWith('/v1')) {
    url = url.slice(0, -3).replace(/\/+$/, '');
  }
  return url;
}

export function assertSafePath(path: string): string {
  const trimmed = path.trim();
  const withSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  if (!withSlash.startsWith('/v1/')) {
    throw new UolApiError('path must start with /v1/');
  }
  if (withSlash.includes('..') || withSlash.includes('://')) {
    throw new UolApiError('path must be a relative UOL API path');
  }
  if (!/^\/v1\/[A-Za-z0-9._\-\/]+$/.test(withSlash)) {
    throw new UolApiError('path contains unsupported characters');
  }
  return withSlash.replace(/\/{2,}/g, '/');
}

function credentials(): { baseUrl: string; email: string; token: string } {
  const baseUrl = normalizeBaseUrl(process.env.UOL_API_BASE_URL ?? '');
  const email = process.env.UOL_API_EMAIL?.trim() ?? '';
  const token = process.env.UOL_API_TOKEN?.trim() ?? '';
  if (!baseUrl || !email || !token) {
    throw new UolApiError(
      'UOL_API_BASE_URL, UOL_API_EMAIL and UOL_API_TOKEN must be configured',
    );
  }
  return { baseUrl, email, token };
}

function basicAuthHeader(email: string, token: string): string {
  return `Basic ${Buffer.from(`${email}:${token}`, 'utf8').toString('base64')}`;
}

export function compactQuery(
  query?: Record<string, string | number | boolean | null | undefined>,
): Record<string, string> {
  const out: Record<string, string> = {};
  if (!query) {
    return out;
  }
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null || value === '') {
      continue;
    }
    out[key] = String(value);
  }
  return out;
}

export async function uolFetch(options: {
  method: string;
  path: string;
  query?: Record<string, string | number | boolean | null | undefined>;
  body?: unknown;
}): Promise<unknown> {
  const { baseUrl, email, token } = credentials();
  const path = assertSafePath(options.path);
  const method = options.method.toUpperCase();
  const query = compactQuery(options.query);
  const url = new URL(`${baseUrl}${path}`);
  for (const [key, value] of Object.entries(query)) {
    url.searchParams.set(key, value);
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
    Authorization: basicAuthHeader(email, token),
    'User-Agent': 'uol-mcp-http (+https://github.com/ondrejsanetrnik/uol-mcp-http)',
  };

  let body: string | undefined;
  if (options.body !== undefined && options.body !== null && method !== 'GET') {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(options.body);
  }

  const response = await fetch(url, { method, headers, body });
  const text = await response.text();
  let parsed: unknown = text;
  if (text) {
    try {
      parsed = JSON.parse(text) as unknown;
    } catch {
      parsed = text;
    }
  } else {
    parsed = null;
  }

  if (!response.ok) {
    const message =
      typeof parsed === 'object' && parsed !== null && 'message' in parsed
        ? String((parsed as { message: unknown }).message)
        : text || response.statusText;
    throw new UolApiError(
      message || `HTTP ${response.status}`,
      response.status,
      parsed,
    );
  }

  return parsed;
}
