# Publishing Guide for OpenTaste CLI

This guide covers the complete process for publishing the `opentaste` package to npm using changesets.

## Prerequisites

Before publishing, ensure you have:

1. **npm access**: You must be logged into npm with publish access
   ```bash
   npm whoami
   ```

2. **Clean working directory**: Commit or stash any changes
   ```bash
   git status
   ```

3. **Tests passing**: Verify the package works correctly
   ```bash
   pnpm --filter opentaste build
   opentaste --help
   opentaste -v
   ```

## Quick Release Process

**TL;DR** - Run these commands from the **root directory**:

```bash
# 1. Edit .changeset/config.json:
#    - Remove "opentaste" from ignore array
#    - Add "command-code" to ignore array
#    This ensures only taste gets versioned, not command-code

# 2. Exit pre-release mode (repo is in beta mode by default)
pnpm changeset pre exit

# 3. Add a changeset for your changes
pnpm changeset
# When prompted, select ONLY 'taste' package (use space to select)

# 4. Update package versions based on changesets
pnpm changeset version

# 5. Build the obfuscated version
pnpm --filter opentaste build:obfuscated

# 6. Publish to npm (will use latest tag since not in pre-release mode)
pnpm changeset publish

# 7. Create a git release with the new version
grlz "opentaste@v$(node -p "require('./packages/taste-cli/package.json').version")"  # Create a git release with the version

# 8. Re-enter beta pre-release mode for command-code releases
pnpm changeset pre enter beta

# 9. Edit .changeset/config.json back to original state:
#    - Remove "command-code" from ignore array
#    - Add "opentaste" back to ignore array
```

> 💡 **Important**: The repo is in beta pre-release mode by default for `command-code` releases. We temporarily exit this mode for `taste` releases to publish to the `latest` tag, then re-enter beta mode.

> 💡 **Why these steps**:
> - `taste` is kept in ignore to prevent auto-versioning when releasing `command-code`
> - `command-code` is temporarily added to ignore to prevent auto-versioning when releasing `taste`
> - Exit/re-enter pre-release mode so `taste` publishes to `latest` tag (not `beta`)


<!-- Unsure if below is correct -->
<!-- ## Detailed Publishing Process

### 1. Add a Changeset

Create a changeset describing your changes (run from **root directory**):

```bash
pnpm changeset
```

You'll be prompted:

1. **Which packages would you like to include?**
   - Use arrow keys to navigate
   - Press **space** to select `taste` (it will show `[x] taste`)
   - DO NOT select `command-code` unless you also changed that package
   - Press **enter** to confirm

2. **What kind of change is this for taste?** Choose:
   - `patch`: Bug fixes, minor improvements (0.0.X)
   - `minor`: New features, non-breaking changes (0.X.0)
   - `major`: Breaking changes (X.0.0)

3. **Summary**: Describe the changes

This creates a file in `.changeset/` directory at the root.

**Example:**
```
🦋  Which packages would you like to include?
◯ command-code
◉ taste          <-- selected with space

🦋  What kind of change is this for taste?
❯ patch
  minor
  major
```

**Example changeset:**
```markdown
---
"opentaste": patch
---

Add update command to CLI and improve version flag handling
```

### 2. Update Versions

Apply changesets to update package versions and generate CHANGELOG:

```bash
pnpm changeset version
```

This will:
- Update `packages/taste/package.json` version
- Update `packages/taste/CHANGELOG.md`
- Delete applied changeset files

### 3. Build with Obfuscation

Build the production-ready obfuscated version:

```bash
pnpm --filter opentaste build:obfuscated
```

**Build configurations:**
- `build`: Standard build (no obfuscation)
- `build:obfuscated`: Minified with Terser (recommended for production)
- `build:balanced`: Balanced optimization

### 4. Commit and Create Release

Commit the version changes and create a git release:

```bash
# Commit the changes
git add .
git commit -m "chore(opentaste): release v0.0.X"

# Create a release using grlz
grlz 'opentaste v0.0.X'
```

### 5. Publish to npm

Publish the package to npm:

```bash
pnpm changeset publish
```

This will publish to npm with the `latest` tag.

## Alpha/Pre-release Process

### Check Current Pre-release Mode

First, check if the monorepo is already in pre-release mode:

```bash
# Check if .changeset/pre.json exists
ls -la .changeset/pre.json
```

- **If file exists**: Repo is in pre-release mode (all changesets will create alpha versions)
- **If file doesn't exist**: Repo is in normal mode (changesets will create stable versions)

### Publishing Alpha Releases

#### Option 1: If Repo is Already in Pre-release Mode

If `.changeset/pre.json` exists, simply:

```bash
# 1. Add changeset (select taste only)
pnpm changeset

# 2. Update versions (will add alpha tag automatically)
pnpm changeset version

# 3. Build obfuscated version
pnpm --filter opentaste build:obfuscated

# 4. Commit and release
git add .
git commit -m "chore(opentaste): release v0.0.X-alpha.Y"
grlz 'opentaste v0.0.X-alpha.Y'

# 5. Publish with alpha tag
pnpm changeset publish
```

#### Option 2: Entering Pre-release Mode

If you need to enter pre-release mode for the first time:

```bash
# 1. Enter pre-release mode (alpha or beta)
pnpm changeset pre enter alpha

# 2. Add changeset
pnpm changeset

# 3. Update versions (will add alpha tag)
pnpm changeset version

# 4. Build obfuscated version
pnpm --filter opentaste build:obfuscated

# 5. Commit and release
git add .
git commit -m "chore(opentaste): release v0.0.X-alpha.Y"
grlz 'opentaste v0.0.X-alpha.Y'

# 6. Publish with alpha tag
pnpm changeset publish

# 7. Exit pre-release mode (when done with alpha releases)
pnpm changeset pre exit
```

### Publishing Stable Release (While in Pre-release Mode)

If the repo is in pre-release mode but you want to publish a **stable** release of taste:

```bash
# 1. Exit pre-release mode temporarily
pnpm changeset pre exit

# 2. Add changeset for taste
pnpm changeset

# 3. Update versions (will create stable version)
pnpm changeset version

# 4. Build and publish
pnpm --filter opentaste build:obfuscated
grlz 'opentaste v0.0.X'
pnpm changeset publish

# 5. Re-enter pre-release mode if needed for other packages
pnpm changeset pre enter alpha
```

**Installing alpha versions:**
```bash
npm i -g opentaste@alpha
# or specific version
npm i -g opentaste@0.0.1-alpha.0
```

> ⚠️ **Important**: Pre-release mode affects the **entire monorepo**. If `.changeset/pre.json` exists, all packages will get alpha versions. Coordinate with the team before changing pre-release mode.

## Post-Publish Verification

After publishing, verify the package:

1. **Check npm registry:**
   ```bash
   npm view opentaste
   npm view opentaste versions
   npm view opentaste dist-tags
   ```

2. **Test global installation:**
   ```bash
   npm i -g opentaste@latest
   opentaste -v
   opentaste --help
   opentaste list
   ```

3. **Test with npx:**
   ```bash
   npx opentaste -v
   npx opentaste list
   ```

## Common Issues

### Issue: `npm publish` fails with 403

**Solution:** Ensure you're logged in and have publish access:
```bash
npm whoami
npm login
```

### Issue: Version already exists

**Solution:** The version in `package.json` already exists on npm. Create a new changeset:
```bash
pnpm changeset
pnpm changeset version
```

### Issue: Build fails

**Solution:** Check TypeScript errors:
```bash
pnpm --filter opentaste typecheck
pnpm lint
```

### Issue: Changeset publish fails

**Solution:** Ensure you've built the package first:
```bash
pnpm --filter opentaste build:obfuscated
pnpm changeset publish
```

## Development Workflow

### Testing Changes Locally

Use npm link for local testing:

```bash
cd packages/taste
npm link

# Test globally
opentaste -v
opentaste list

# When done testing
npm unlink -g opentaste
```

### Watch Mode

For active development:

```bash
# From root
pnpm dev:opentaste

# Or from package directory
cd packages/taste
pnpm dev
```

## Release Checklist

- [ ] Commit all changes to the codebase
- [ ] Run `pnpm lint` to ensure code quality
- [ ] Test locally with `npm link`
- [ ] Add changeset: `pnpm changeset`
- [ ] Update versions: `pnpm changeset version`
- [ ] Review updated `CHANGELOG.md`
- [ ] Build obfuscated: `pnpm --filter opentaste build:obfuscated`
- [ ] Commit and release: `grlz 'opentaste vX.X.X'`
- [ ] Publish to npm: `pnpm changeset publish`
- [ ] Verify on npm registry: `npm view opentaste`
- [ ] Test installation: `npx opentaste -v`

## NPM Package Info

- **Package name**: `opentaste`
- **Registry**: https://www.npmjs.com/package/opentaste
- **Access**: Public
- **Tags**:
  - `latest`: Production releases
  - `alpha`: Alpha/preview releases

## Support

For issues or questions about publishing:
- Check the build output for errors
- Verify npm access: `npm whoami`
- Contact the team for npm organization access -->
