import {readFileSync} from 'fs';
import {fileURLToPath} from 'url';
import {dirname} from 'path';
import {findUpSync} from 'find-up';

/**
 * Get the package.json data for the current package
 * @returns Parsed package.json object
 */
export function getPackageJson() {
	const importMetaUrl = import.meta.url;
	const __filename = fileURLToPath(importMetaUrl);
	const __dirname = dirname(__filename);

	const packageJsonPath = findUpSync('package.json', {cwd: __dirname});

	if (!packageJsonPath) {
		throw new Error('Could not find package.json');
	}

	const pkg = JSON.parse(readFileSync(packageJsonPath, 'utf8'));
	return pkg;
}
