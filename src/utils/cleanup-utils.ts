import * as path from 'path';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'fs';

/** Lists the pages of the latest run, so that the next one knows which files it may remove */
const PAGE_LIST = '.e2e-docs-pages.json';

/**
 * Removes the pages an earlier run wrote but this one did not: their test was removed or renamed.
 * Only listed pages inside the output directory are removed, never other files.
 *
 * @param outputDir Path to the output directory
 * @param writtenFiles Paths of the files this run wrote
 */
export const removeOldPages = (outputDir: string, writtenFiles: string[]): void => {
  const listFile = path.join(outputDir, PAGE_LIST);
  const pages = writtenFiles.map(file => path.relative(outputDir, file).replace(/\\/g, '/')).sort();
  const earlierPages: string[] = existsSync(listFile) ? JSON.parse(readFileSync(listFile, 'utf8')) : [];

  const current = new Set(pages);
  earlierPages
    .filter(page => !current.has(page) && /\.(html|md)$/.test(page) && !page.split('/').includes('..'))
    .forEach(page => rmSync(path.join(outputDir, page), { force: true }));

  writeFileSync(listFile, JSON.stringify(pages, null, 2));
};
