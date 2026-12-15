import { createPackageFromFiles } from '@electron/asar';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { finished } from 'node:stream/promises';

/** Finish and close the real archive before fixture metadata or reads consume it.
 * @param {string} root Source directory. @param {string} archive Archive path.
 * @returns {Promise<void>} Rejects archive write failures. @since v0.19.2
 */
export async function createFixtureAsar(root, archive) {
  // The binding test compares two complete archives. Parallel glob traversal
  // can assign different payload offsets to the same files on each pass.
  const paths = (await readdir(root, { recursive: true })).sort().map((file) => join(root, file));
  await finished(await createPackageFromFiles(root, archive, paths), { cleanup: true });
}
