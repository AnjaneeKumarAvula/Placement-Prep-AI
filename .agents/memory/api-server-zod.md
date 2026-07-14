---
name: API Server Zod Version
description: The api-server package uses Zod v3, not v4. Different import path and API.
---

The workspace `pnpm-workspace.yaml` catalog pins `zod: ^3.25.x`. The `lib/` packages import from `zod/v4` because drizzle-zod's generated schemas use v4 exports, but **api-server route handlers must import from `"zod"` (plain, not `"zod/v4"`)**.

**Why:** The api-server package has `"zod": "catalog:"` which resolves to v3. Importing `zod/v4` fails with "module not found" in that package context.

**How to apply:**
- In api-server route files: `import { z } from "zod"`
- In api-server, use Zod v3 API: `z.string().email()` not `z.email()`, `z.number().int().nonnegative()` not `z.number().int().min(0)`
- In lib/* packages (db, api-zod): `import { z } from "zod/v4"` is fine
