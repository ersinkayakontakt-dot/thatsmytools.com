import type { APIRoute } from 'astro';
import {
  mcpCapabilities,
  mcpEndpoint,
  mcpProtocolVersions,
  mcpServerInfo,
} from '../../../lib/agentInfo';

/**
 * MCP Server Card. Beschreibt den tatsächlich vorhandenen Server unter
 * /api/mcp.php; ohne ihn darf es diese Datei nicht geben (E-017).
 * `remotes` folgt SEP-2127, `capabilities` erwartet der ältere SEP-1649.
 */
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
        ...mcpServerInfo,
        remotes: [
          {
            type: 'streamable-http',
            url: mcpEndpoint,
            supportedProtocolVersions: mcpProtocolVersions,
          },
        ],
        capabilities: mcpCapabilities,
      },
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
