import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { cvFile } from '../data/site';

/** URL del CV si el PDF fue colocado en public/cv/. Si no existe, no se muestra el botón. */
export const cvHref: string | null = existsSync(join(process.cwd(), 'public', 'cv', cvFile)) ? `/cv/${cvFile}` : null;
