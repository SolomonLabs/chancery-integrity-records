# Release RELEASE_TAG_OR_BUILD_ID - EXAMPLE

**This is a placeholder entry showing the shape of a release record.**

One short section per question a reader actually has:

## What changed

Plain-language summary of what this release does differently from the previous
one, with links to the source repository changes.

## Why

The reason the release was cut: feature, fix, audit remediation, dependency
pin, or authority change.

## Evidence

Every file in this directory, what produced it, and the single command that
checks the set:

```bash
node tools/verify-deployment.mjs --rpc <url> --release builds/RELEASE_TAG_OR_BUILD_ID/
```
