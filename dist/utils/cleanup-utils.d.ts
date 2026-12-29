/**
 * Removes the pages an earlier run wrote but this one did not: their test was removed or renamed.
 * Only listed pages inside the output directory are removed, never other files.
 *
 * @param outputDir Path to the output directory
 * @param writtenFiles Paths of the files this run wrote
 */
export declare const removeOldPages: (outputDir: string, writtenFiles: string[]) => void;
