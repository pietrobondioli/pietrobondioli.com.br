import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Seeds Cloudflare KV (binding: CLAPS_KV) from data/claps-seed.json.
 *
 * Usage:
 *   npm run seed:claps -- --namespace-id <KV_NAMESPACE_ID> [--remote]
 *   npm run seed:claps -- --dry-run
 */
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const remote = args.includes('--remote');
const nsIdx = args.indexOf('--namespace-id');
const namespaceId = nsIdx >= 0 ? args[nsIdx + 1] : undefined;

if (!dryRun && !namespaceId) {
  console.error(
    'Usage: node scripts/seed-claps-kv.mjs --namespace-id <KV_NAMESPACE_ID> [--remote] | --dry-run'
  );
  process.exit(1);
}

const seedPath = resolve(process.cwd(), 'data/claps-seed.json');
const seed = JSON.parse(readFileSync(seedPath, 'utf8'));

const bulkPayload = Object.entries(seed)
  .filter(([, count]) => typeof count === 'number' && count > 0)
  .map(([key, count]) => ({
    key: `claps:${key}`,
    value: String(count),
  }));

console.log(`Found ${Object.keys(seed).length} articles (${bulkPayload.length} with claps > 0).`);

if (dryRun) {
  console.log('Dry run payload:', JSON.stringify(bulkPayload, null, 2));
  process.exit(0);
}

for (const entry of bulkPayload) {
  const cmdArgs = [
    'wrangler',
    'kv',
    'key',
    'put',
    `--namespace-id=${namespaceId}`,
    entry.key,
    entry.value,
    ...(remote ? ['--remote'] : []),
  ];
  console.log(`Seeding ${entry.key} = ${entry.value}`);
  execFileSync('npx', cmdArgs, { stdio: 'inherit' });
}

console.log('Done seeding CLAPS_KV.');
