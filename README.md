# Ram Shrestha portfolio

Static site served at https://ramshrestha935.com.np from Cloudflare Pages.

- `public/`: the website (only this folder is deployed)
- `tests/`: checks run before every deployment (`node --test tests/site.test.mjs`)
- `.github/workflows/deploy.yml`: CI/CD pipeline

Pull requests run the tests. Pushes to `main` run the tests, deploy, then check the live site.

## Pipeline settings (GitHub > Settings > Secrets and variables > Actions)

| Name | Type | Value |
| --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | Secret | Token with Account > Cloudflare Pages > Edit |
| `CLOUDFLARE_ACCOUNT_ID` | Secret | Cloudflare account ID |
| `CF_PAGES_PROJECT` | Variable | Name of the Pages project |
