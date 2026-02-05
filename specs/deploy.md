# Deployment

Deploys to: npm

Follow [PUBLISHING.md](../PUBLISHING.md) for detailed publishing instructions.

## Quick Release

```sh
npm login # again before publishing OR add your publish token to ~/.npmrc
pnpm changeset
pnpm changeset version
pnpm --filter opentaste build:obfuscated
pnpm changeset publish --tag latest       # Publish to npm with latest tag
grlz "opentaste@v$(node -p "require('./package.json').version")"  # Create a git release with the version
```
