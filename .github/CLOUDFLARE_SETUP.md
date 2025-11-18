# Cloudflare GitHub Actions Setup

This repository is configured with GitHub Actions to automatically deploy to Cloudflare Workers after PR merges to the main branch.

## Workflow Overview

The workflow (`.github/workflows/cloudflare-deploy.yml`) consists of three jobs:

1. **Test Job**: Runs the test suite using `npm test`
2. **Type Check Job**: Validates TypeScript types using Astro's type checker
3. **Build and Deploy Job**: Builds the Astro project and deploys to Cloudflare Workers

## Required GitHub Secrets

To enable Cloudflare deployment, you need to configure the following secrets in your GitHub repository:

### 1. CLOUDFLARE_API_TOKEN

Create a Cloudflare API token with the following permissions:
- Account > Workers Scripts > Edit
- Account > Workers Tail > Read (optional, for logs)

**Steps to create:**
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/profile/api-tokens)
2. Click "Create Token"
3. Use the "Edit Cloudflare Workers" template or create a custom token
4. Copy the token and add it to GitHub Secrets

### 2. CLOUDFLARE_ACCOUNT_ID

Your Cloudflare Account ID can be found:
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Select any domain
3. Look for "Account ID" in the right sidebar (Overview page)
4. Copy and add it to GitHub Secrets

## Adding Secrets to GitHub

1. Go to your repository on GitHub
2. Navigate to **Settings** > **Secrets and variables** > **Actions**
3. Click **New repository secret**
4. Add both `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`

## Workflow Triggers

The deployment workflow is triggered:
- Automatically on push to `main` or `master` branch (after PR merge)
- Manually via the "Actions" tab using `workflow_dispatch`

## Workflow Jobs

### Test Job
- Runs on every push to main/master
- Executes `npm test` to ensure code quality
- Deployment only proceeds if tests pass

### Type Check Job
- Runs in parallel with tests
- Validates TypeScript types using `astro check`
- Ensures type safety across the codebase

### Build and Deploy Job
- Only runs after tests pass successfully
- Builds the Astro project using `npm run build`
- Deploys to Cloudflare Workers using Wrangler
- Uses the configuration from `wrangler.jsonc`

## Testing the Workflow

1. Make changes to your code
2. Create a pull request
3. After PR approval, merge to main
4. The workflow will automatically trigger
5. Monitor progress in the **Actions** tab
6. Check deployment status on Cloudflare Dashboard

## Manual Deployment

To manually trigger a deployment:
1. Go to **Actions** tab
2. Select "Cloudflare Deployment" workflow
3. Click "Run workflow"
4. Select the branch and click "Run workflow"

## Troubleshooting

### Deployment Fails with Authentication Error
- Verify `CLOUDFLARE_API_TOKEN` is correctly set
- Ensure the token has the right permissions
- Check if the token has expired

### Build Fails
- Check the build logs in the Actions tab
- Ensure all dependencies are properly listed in `package.json`
- Test the build locally with `npm run build`

### Tests Fail
- Review test output in the Actions tab
- Run tests locally with `npm test`
- Fix failing tests before merging PRs

## Local Development

To test your Cloudflare Workers setup locally:

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Test with Wrangler
npx wrangler dev
```

## Additional Resources

- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [Wrangler CLI Documentation](https://developers.cloudflare.com/workers/wrangler/)
- [Astro Cloudflare Adapter](https://docs.astro.build/en/guides/integrations-guide/cloudflare/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
