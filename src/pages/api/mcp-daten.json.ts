import type { APIRoute } from 'astro';
import { mcpData } from '../../lib/agentInfo';

/** Datengrundlage für public/api/mcp.php, siehe src/lib/agentInfo.ts. */
export const GET: APIRoute = () =>
  new Response(JSON.stringify(mcpData()), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
