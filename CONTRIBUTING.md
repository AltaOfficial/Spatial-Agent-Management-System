# Contributing to SAMS

Thanks for helping out! SAMS is early, so expect things to move.

## Setup

You need Node 26 and pnpm (don't use npm).

```sh
pnpm install
pnpm dev:desktop   # desktop app with hot reload
pnpm dev:server    # server in watch mode
```

See the root README for every command.

## Making a change

1. Open an issue first for anything bigger than a small fix, so we can agree on the approach.
2. Branch from `main`.
3. Before pushing, run `pnpm lint`, `pnpm typecheck` and `pnpm format`.
4. Open a PR and fill in the template.

## PR titles

PRs are squash-merged, so **the PR title becomes the commit message** and the changelog entry.
Use [Conventional Commits](https://www.conventionalcommits.org):

| Prefix                                     | Use for           | Version bump |
| ------------------------------------------ | ----------------- | ------------ |
| `feat:`                                    | new functionality | minor        |
| `fix:`                                     | bug fixes         | patch        |
| `feat!:` / `fix!:`                         | breaking changes  | major        |
| `docs:` `chore:` `ci:` `refactor:` `test:` | everything else   | none         |

Example: `feat: add mail slot object`

## Releases

Releases are automated with release-please. Maintainers merge the release PR when it's time to ship;
you don't need to bump versions or edit the changelog.
