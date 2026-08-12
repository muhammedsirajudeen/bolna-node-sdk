# bolna-nodejs-sdk

The official Node.js SDK for the Bolna API.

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
  const response = await client.ping();
  console.log(response);
}

main();
```

## Development

- `npm run dev` to watch for changes and build.
- `npm run build` to build the library.
- `npm run test` to run tests.
- `npm run typecheck` to verify types.
