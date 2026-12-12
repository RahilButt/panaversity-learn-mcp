# Step 00: Readiness Check Notes

## Tool versions

| Tool | Version |
| --- | --- |
| Node.js | v26.15.0 (LTS, meets the 24.22.1 minimum) |
| npm | 11.21.3 |
| git | 2.50.1.windows.1 |
| Cloudflare CLI (`npx cf`) | 1.1.0 |
| curl.exe | 8.13.0 |

## Setup

- Fork: `github.com/RahilButt/panaversity-learn-mcp` (upstream: `github.com/panaversity/learn-mcp`)
- Local clone: `C:\Users\Rahil_PC\Desktop\BootCamp\learn-mcp`
- Remotes: `origin` = my fork, `upstream` = the bootcamp repo
- Fork and clone were at the same commit as upstream at setup time.

## Seven checks

| Check | Passed? | What I read |
| --- | --- | --- |
| 1. Git and GitHub | Yes | — |
| 2. The terminal | Yes | — |
| 3. Reading TypeScript | Not yet | 13.1, 13.3, 13.6, 14.2, 14.4, 14.5, 14.8, 14.9 |
| 4. HTTP, JSON and APIs | Not yet | 14.7 (parts of a request, JSON, status codes, where the key goes) |
| 5. SQL basics | Not yet | 19.2, 19.3 |
| 6. Keeping secrets safe | Not yet | 14.7, 17.8, field guide F0, F1, F6 |
| 7. Working with Claude in a Claude project | Not yet | 12.1, 12.3, 12.6, 12.8, 16.1 |

## Evidence

- Check 2: `node --version`, `npm --version`, `git --version` and `npx cf --version` all printed a version. Setting `$env:STOCKROOM_ENV = "dev"` and reading it back in the same session printed `dev`; a new session printed nothing.
- Check 4: `curl.exe -i https://api.github.com/repos/panaversity/learn-mcp` returned `HTTP/1.1 200`, `Content-Type: application/json`, and `"default_branch": "main"`.

## Next

For each check marked "Not yet", read the linked lessons in `README.md`, retake its test, then update its row and commit in GitHub Desktop.

## Reflection

- What I learned: how to set up the bootcamp locally with my fork as `origin` and the bootcamp repo as `upstream`, and how to verify my toolchain.
- What was hard and how I got past it: my fork is named `panaversity-learn-mcp`, so cloning `RahilButt/learn-mcp` failed; I fixed it by checking my GitHub account and repointing the remote.
- What I will learn next on my own: the five skills I have not passed yet (TypeScript, HTTP/JSON, SQL, secrets and Claude projects), then build my first remote MCP server in Step 01.
