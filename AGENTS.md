# Prosperity UA — agent brief (read first)

Site for **prosperityua.uk**. Local folder (legacy spelling): `ukranianrestraunt`. Owner context: TTMMs (Ivan).

**Live is the source of truth.**

## Canonical locations

| What | Where |
|---|---|
| Local code | `~/Desktop/projects/ukranianrestraunt` |
| GitHub | `git@github.com:Vasylevsk/hounslowukrainianrestraunt.git` |
| GitLab | `git@gitlab.com:trytomakemistakes/prosperity.git` |
| Live | SSH `root@159.65.82.96` · `/var/www/prosperity` (static `build/` style tree) |
| SSH key | `~/.ssh/id_ed25519` |

SEO isolate: `prosperityua-seo-phase1` — not the working tree.

## Deploy (only when explicitly requested)

1. Diff against `/var/www/prosperity`.
2. Deploy the built static output the server actually serves (confirm nginx `root`).
3. Do not deploy SEO isolate with `--delete`.
4. Smoke `https://prosperityua.uk/`.

## Working rules

1. Two remotes exist — know which one you push to.
2. Chat starter: `portfolio · prosperityua.uk · ~/Desktop/projects/ukranianrestraunt · hounslowukrainianrestraunt / prosperity`
