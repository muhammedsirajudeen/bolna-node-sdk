# bolna-nodejs-sdk

The official Node.js SDK for the Bolna API. Under construction... Contributors Welcome!

https://github.com/muhammedsirajudeen/bolna-node-sdk.git

## Installation

```bash
npm install bolna-nodejs-sdk
```

## Usage

```typescript
import { BolnaClient } from 'bolna-nodejs-sdk';

const client = new BolnaClient({
  apiKey: process.env.BOLNA_API_KEY || 'your-api-key',
});

async function main() {
  // Check if API is reachable
  const response = await client.agents.ping();
  console.log('Ping Response:', response);

  // Retrieve a specific agent
  const agent = await client.agents.getAgent('your-agent-id');
  console.log('Agent Data:', agent);
}

main();
```

## Development

- `npm run dev` to watch for changes and build.
- `npm run build` to build the library.
- `npm run test` to run tests.
- `npm run typecheck` to verify types.
