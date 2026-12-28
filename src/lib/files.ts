import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** true para URLs externas ou arquivos que existem em public/ (avaliado no build). */
export function publicFileExists(src: string): boolean {
  return /^https?:\/\//.test(src) || existsSync(join(process.cwd(), 'public', src));
}
