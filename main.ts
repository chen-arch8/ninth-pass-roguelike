import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
const root = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (const required of ['game/index.html', 'screenshots']) {
  if (!existsSync(join(root, required))) throw new Error(`Missing required hand-in path: ${required}`);
}
const images = readdirSync(join(root, 'screenshots'), { withFileTypes: true })
  .filter(entry => entry.isFile() && /\.(png|jpe?g)$/i.test(entry.name));
if (images.length < 3 || images.length > 4) {
  throw new Error(`screenshots/ must contain 3 or 4 image files; found ${images.length}`);
}
mkdirSync(out, {recursive:true});
for (const dir of ['game','screenshots']) cpSync(join(root,dir),join(out,dir),{recursive:true});
writeFileSync(join(out,'dossier.json'),buildDossier(out,{text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000}));
