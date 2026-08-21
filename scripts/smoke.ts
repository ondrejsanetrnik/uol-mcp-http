import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const url = process.argv[2];
const token = process.env.MCP_AUTH_TOKEN?.trim();
if (!url || !token) {
  console.error('Usage: MCP_AUTH_TOKEN=… npx tsx scripts/smoke.ts http://127.0.0.1:8000/mcp');
  process.exit(1);
}

const transport = new StreamableHTTPClientTransport(new URL(url), {
  requestInit: {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  },
});

const client = new Client({ name: 'uol-smoke', version: '1.0.0' });
await client.connect(transport);

const ping = await client.callTool({ name: 'uol_ping', arguments: {} });
console.log('PING', JSON.stringify(ping, null, 2));

const preview = await client.callTool({
  name: 'uol_request',
  arguments: {
    method: 'POST',
    path: '/v1/contacts',
    body: { name: 'MCP preview must not create' },
  },
});
console.log('PREVIEW', JSON.stringify(preview, null, 2));

await client.close();
